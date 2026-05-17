import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import { Pool } from "pg"

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

function createPrismaClient() {
  const connectionString = process.env.POSTGRES_PRISMA_URL || process.env.POSTGRES_URL || process.env.DATABASE_URL
  
  if (!connectionString) {
    // During build, connectionString might not be available - return a stub
    if (process.env.NEXT_PHASE === "phase-production-build") {
      return {} as PrismaClient
    }
    throw new Error("Database URL not configured. Set DATABASE_URL, POSTGRES_PRISMA_URL, or POSTGRES_URL environment variable.")
  }

  const pool = new Pool({ connectionString })
  const adapter = new PrismaPg(pool)
  
  return new PrismaClient({ adapter })
}

export let prisma: PrismaClient | any

if (!globalForPrisma.prisma) {
  try {
    globalForPrisma.prisma = createPrismaClient()
  } catch (e) {
    // Build-time only, create stub
    globalForPrisma.prisma = {} as PrismaClient
  }
}

prisma = globalForPrisma.prisma
