import path from 'node:path'
import { defineConfig } from 'prisma/config'

export default defineConfig({
  earlyAccess: true,
  schema: path.join(__dirname, 'schema.prisma'),
  migrate: {
    async url() {
      const url = process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_PRISMA_URL
      return url || ''
    }
  }
})
