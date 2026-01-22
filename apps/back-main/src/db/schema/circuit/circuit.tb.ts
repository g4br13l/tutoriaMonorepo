import { pgTable, unique, uuid } from 'drizzle-orm/pg-core'
import { circuitStatusTb } from '../circuitStatus/circuitStatus.tb'
import { monetary, smallVarchar, timesDefaultCols, uuidV7DefaultFn } from '../helpers/columns.helpers'



export const circuitTb = pgTable(
  'circuit',
  {
    id: uuid().primaryKey().$defaultFn(uuidV7DefaultFn),
    title: smallVarchar().notNull(),
    salary: monetary(),
    statusId: uuid().notNull().references(() => circuitStatusTb.id),
    ...timesDefaultCols,
  },
  (tb) => [unique('unique_CircuitStatus').on(tb.title, tb.statusId)],
)

