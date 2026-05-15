import path from 'node:path'
import { defineConfig } from 'prisma/config'

export default defineConfig({
  earlyAccess: true,
  schema: path.join(__dirname, 'schema.prisma'),
  datasource: {
    name: 'db',
    async url() {
      return process.env.POSTGRES_PRISMA_URL || process.env.POSTGRES_URL_NON_POOLING || ''
    }
  },
  migrate: {
    async url() {
      return process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_PRISMA_URL || ''
    }
  }
})
