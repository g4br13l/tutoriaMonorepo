/**
 * Cross-platform env loader wrapper for bun commands.
 * Usage: bun env/withEnv.ts <command> [args...]
 * Example: bun env/withEnv.ts drizzle-kit generate
 */


import { $ } from 'bun'
import { resolve } from 'path'



const args = process.argv.slice(2)

if (args.length === 0) {
  console.error('Usage: bun env/withEnv.ts <command> [args...]')
  process.exit(1)
}

const rootEnvPath = resolve(import.meta.dir, '../../../env/.env')
const localEnvPath = resolve(import.meta.dir, '.env')

const result =
  await $`bun --env-file=${rootEnvPath} --env-file=${localEnvPath} ${args}`.nothrow()

process.exit(result.exitCode)
