import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js'
import { circuitTb } from './circuit/circuit.tb'
import { circuitTbSeed } from './circuit/circuit.tb.seed'
import { circuitStatusTb } from './circuitStatus/circuitStatus.tb'
import { circuitStatusTbSeed } from './circuitStatus/circuitStatus.tb.seed'
import { makeTbDef, type TableDefT } from './helpers/dbTables.port'



/* The order is important to reset the tables with dependencies first */
export const dbTables = {
  circuitTb: circuitTb,
  circuitStatusTb: circuitStatusTb,
}

/** Full schema-aware database type - use this outside of table definitions */
export type DbT = PostgresJsDatabase<typeof dbTables>

/** Composed table definitions (schema + seed) satisfying TableDefT contract */
export const dbTablesGroups: TableDefT[] = [
  makeTbDef(circuitStatusTb, circuitStatusTbSeed),
  makeTbDef(circuitTb, circuitTbSeed),
]
