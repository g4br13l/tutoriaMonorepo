import z from "zod";

/**
 * Root environment variables shared across all apps in the monorepo.
 * These are loaded from the root `.env` file.
 */

const rootEnvSchema = z.object({
  ENVIRONMENT: z.enum(["development", "stage", "production"]).default("development"),
  LOG_LEVEL: z.enum(["trace", "debug", "info", "warn", "error", "fatal"]).default("info"),
});

export const rootEnv = rootEnvSchema.parse(process.env)
export type RootEnvT = z.infer<typeof rootEnvSchema>