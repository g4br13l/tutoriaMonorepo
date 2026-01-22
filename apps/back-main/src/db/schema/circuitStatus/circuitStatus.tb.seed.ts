import { seed } from 'drizzle-seed'
import { circuitStatusTb } from './circuitStatus.tb'
import type { DbGenericT } from '../helpers/dbTables.port'
import { circuitStatusEntity } from '@repo/core/all'



export async function circuitStatusTbSeed(db: DbGenericT): Promise<void> {
  console.log('(circuitStatusTbSeed)')

  const { names, labels, tags } = circuitStatusEntity().getEachProp()

  console.log({ names, labels, tags })

  await seed(db, { circuitStatusTb }).refine((f) => ({
    circuitStatusTb: {
      columns: {
        name: f.valuesFromArray({ values: names }),
        label: f.valuesFromArray({ values: labels }),
        tags: f.valuesFromArray({ values: (tags as unknown as string[]) }),
      },
      count: names.length,
    },
  }))
}
