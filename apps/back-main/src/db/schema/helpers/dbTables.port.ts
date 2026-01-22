import type { PgTable } from 'drizzle-orm/pg-core'
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js'



/**
 * Generic database type for use in table definitions.
 * Accepts any schema to avoid circular dependency issues.
 * For full schema-aware type, use DbT from dbTables.ts after tables are composed.
 */
type AnySchemaT = Record<string, PgTable>
export type DbGenericT = PostgresJsDatabase<AnySchemaT>
type TbSeedPortT = (db: DbGenericT) => Promise<void>

/** Contract type for complete table definition (schema + seed) */
export type TableDefT<TTable extends PgTable = PgTable> = {
  tbSchema: TTable
  tbSeed: TbSeedPortT
}

export const makeTbDef = <TTable extends PgTable = PgTable>(
  tbSchema: TTable,
  tbSeed: TbSeedPortT,
) => ({ tbSchema, tbSeed })
