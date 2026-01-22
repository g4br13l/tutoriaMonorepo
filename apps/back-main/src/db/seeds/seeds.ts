import { reset } from 'drizzle-seed'
import { envBackMain } from '../../../env/envBackMain'
import { db, dbConnection } from '../../main'
import { dbTables, dbTablesGroups } from '../schema/dbTables'



function seeds() {

  if (!envBackMain.DB_IS_MIGRATING) {
    throw new Error('You must set DB_IS_MIGRATING env var to true when running migrations')
  }

  async function run() {
    await reset(db, dbTables)
    for (const tbGroup of dbTablesGroups) {
      await tbGroup.tbSeed(db)
    }
    await dbConnection.end()
  }

  return { run }
}


seeds().run()

