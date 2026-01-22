import { migrate } from 'drizzle-orm/postgres-js/migrator'
import { dbDrizzleConfig } from '../../../drizzle.config'
import { envBackMain } from '../../../env/envBackMain'
import { db, dbConnection } from '../../main'
import { setupUpdatedAtTriggers } from './setUpdatedAtFn'



if (!envBackMain.DB_IS_MIGRATING) {
  throw new Error('You must set DB_IS_SEEDING env var to true when running seeds')
}

await migrate(db, { migrationsFolder: dbDrizzleConfig.out! })

await setupUpdatedAtTriggers(db, [
  'circuit',
  'circuit_status',
])

await dbConnection.end()
