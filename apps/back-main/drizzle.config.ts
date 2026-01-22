import { defineConfig, type Config } from 'drizzle-kit'
import { envBackMain } from './env/envBackMain'



function makeDrizzleConfig() {

  const dbConfig: Config = {
    dialect: 'postgresql',
    schema: './src/db/schema/**/*.tb.ts',
    out: './src/db/migrations',
    casing: 'snake_case',
    dbCredentials: {
      url: envBackMain.DB_URL,
    },
    verbose: true,
    strict: true,
  }

  return { dbConfig }

}

const makeDrizzle = makeDrizzleConfig()
export const dbDrizzleConfig = makeDrizzle.dbConfig


export default defineConfig(makeDrizzle.dbConfig)

