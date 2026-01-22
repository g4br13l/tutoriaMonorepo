import { numeric, timestamp, varchar } from 'drizzle-orm/pg-core'



export const timesDefaultCols = {
  updated_at: timestamp({ mode: 'string' }),
  created_at: timestamp({ mode: 'string' }).defaultNow().notNull(),
  deleted_at: timestamp({ mode: 'string' }),
}


/**
 * UUID v7 generator using Bun's native implementation.
 * Generates time-ordered UUIDs in the application layer.
 */
export const uuidV7DefaultFn = () => Bun.randomUUIDv7()


/**
 * Meaning:
* 12 total digits
* 2 decimal places
* Max value: 9,999,999,999.99
 */
export const monetary = () => numeric({ precision: 12, scale: 2, mode: 'number' })

export const smallVarchar = () => varchar({ length: 255 })

