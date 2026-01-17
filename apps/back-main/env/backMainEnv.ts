import z from 'zod'
import { rootEnv, type RootEnvT } from '../../../env/rootEnv'


/**
 * back-main specific environment variables.
 * Extends the root env with app-specific configuration.
 */

const backMainEnvSchema = z.object({
  SERVER_PORT: z.coerce.number().default(3100),
})

const appEnv = backMainEnvSchema.parse(process.env)

export const backMainEnv = {
  ...rootEnv,
  ...appEnv,
} as const satisfies RootEnvT & z.infer<typeof backMainEnvSchema>

export type BackMainEnvT = typeof backMainEnv
