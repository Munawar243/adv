import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import type { PoolConfig } from "pg"

// v3 - Fix SSL by parsing URL and passing explicit params (Prisma 7 workaround)
const PRISMA_VERSION = 3

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
  prismaVersion: number | undefined
}

function parseConnectionString(connectionString: string): PoolConfig {
  const url = new URL(connectionString)
  
  return {
    host: url.hostname,
    port: parseInt(url.port) || 5432,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.slice(1), // Remove leading '/'
    ssl: {
      rejectUnauthorized: false // Required for Supabase/hosted PostgreSQL
    }
  }
}

function createPrismaClient() {
  // Use Supabase's pooled connection URL
  const connectionString = process.env.POSTGRES_PRISMA_URL || process.env.POSTGRES_URL
  
  if (!connectionString) {
    throw new Error("Database connection string not found. Please ensure Supabase integration is connected.")
  }
  
  // Parse URL and pass explicit config to work around Prisma 7 SSL issue
  // See: https://github.com/prisma/prisma/issues/29252
  const poolConfig = parseConnectionString(connectionString)
  const adapter = new PrismaPg(poolConfig)
  
  return new PrismaClient({ adapter })
}

// Force recreation if version changed
if (globalForPrisma.prismaVersion !== PRISMA_VERSION) {
  globalForPrisma.prisma = undefined
  globalForPrisma.prismaVersion = PRISMA_VERSION
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma
