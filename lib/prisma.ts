import { PrismaClient } from "@prisma/client"

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

function createPrismaClient() {
  const databaseUrl = process.env.POSTGRES_PRISMA_URL || process.env.POSTGRES_URL || process.env.DATABASE_URL
  
  if (!databaseUrl) {
    throw new Error("Database URL not configured. Set POSTGRES_PRISMA_URL, POSTGRES_URL, or DATABASE_URL environment variable.")
  }

  return new PrismaClient({
    datasourceUrl: databaseUrl
  })
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma
