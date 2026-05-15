import path from 'node:path'
import { defineConfig } from 'prisma/config'

export default defineConfig({
  earlyAccess: true,
  schema: path.join(__dirname, 'schema.prisma'),
  datasource: {
    get url() {
      const url = process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_PRISMA_URL || process.env.DATABASE_URL
      console.log('[v0] Prisma datasource.url:', url ? 'configured' : 'NOT SET')
      return url || ''
    }
  },
  migrate: {
    async url() {
      const url = process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_PRISMA_URL
      console.log('[v0] Prisma migrate.url:', url ? 'configured' : 'NOT SET')
      return url || ''
    }
  }
})
