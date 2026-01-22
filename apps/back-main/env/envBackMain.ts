import z from 'zod'
import { rootEnv, type RootEnvT } from '../../../env/rootEnv'


/**
 * back-main specific environment variables.
 * Extends the root env with app-specific configuration.
 */

const envBackMainSchema = z.object({
  SERVER_PORT: z.coerce.number().default(3100),
  DB_HOST: z.string(),
  DB_USER: z.string(),
  DB_PASSWORD: z.string(),
  DB_NAME: z.string(),
  DB_PORT: z.coerce.number(),
  DB_URL: z.string(),
  DB_IS_MIGRATING: z.coerce.boolean(),
  DB_IS_SEEDING: z.coerce.boolean(),
})

const appEnv = envBackMainSchema.parse(process.env)

export const envBackMain = {
  ...rootEnv,
  ...appEnv,
} as const satisfies RootEnvT & z.infer<typeof envBackMainSchema>

export type EnvBackMainT = typeof envBackMain
