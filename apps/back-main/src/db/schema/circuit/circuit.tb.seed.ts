import { seed } from 'drizzle-seed'
import { circuitTb } from './circuit.tb'
import { circuitStatusTb } from '../circuitStatus/circuitStatus.tb'
import type { DbGenericT } from '../helpers/dbTables.port'
import { circuitsData } from '@repo/infra-back/all'



export async function circuitTbSeed(db: DbGenericT): Promise<void> {
  console.log('(circuitTbSeed)')

  const statuses = await db.select({ id: circuitStatusTb.id }).from(circuitStatusTb)
  const statusIds = statuses.map((s) => s.id)

  if (statusIds.length === 0) {
    throw new Error('circuitTbSeed requires circuitStatusTb to be seeded first')
  }

  const mockedCircuits = circuitsData().getEachProp()

  await seed(db, { circuitTb }).refine((f) => ({
    circuitTb: {
      columns: {
        title: f.valuesFromArray({ values: mockedCircuits.title, isUnique: true }),
        statusId: f.valuesFromArray({ values: statusIds }),
      },
      count: mockedCircuits.title.length,
    },
  }))
}
