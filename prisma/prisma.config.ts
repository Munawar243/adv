import path from 'node:path'
import { defineConfig } from 'prisma/config'

export default defineConfig({
  earlyAccess: true,
  schema: path.join(__dirname, 'schema.prisma'),
  datasource: {
    name: 'db',
    get url() {
      const url = process.env.POSTGRES_PRISMA_URL || process.env.POSTGRES_URL_NON_POOLING || ''
      if (!url) {
        throw new Error('Database URL not configured. Set POSTGRES_PRISMA_URL or POSTGRES_URL_NON_POOLING environment variable.')
      }
      return url
    }
  },
  migrate: {
    async url() {
      return process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_PRISMA_URL || ''
    }
  }
})
