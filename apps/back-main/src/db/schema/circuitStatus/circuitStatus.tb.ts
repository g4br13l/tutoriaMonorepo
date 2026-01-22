import { pgTable, text, uuid } from 'drizzle-orm/pg-core'
import { smallVarchar, timesDefaultCols, uuidV7DefaultFn } from '../helpers/columns.helpers'



export const circuitStatusTb = pgTable(
  'circuit_status',
  {
    id: uuid().primaryKey().$defaultFn(uuidV7DefaultFn),
    name: smallVarchar().notNull(),
    label: smallVarchar().notNull(),
    tags: text().array().default([]),
    ...timesDefaultCols,
  },
)

