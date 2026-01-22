import { type OpenApiRouteReturnT, openApiRoute } from '@repo/core/all'
import { openApiServerHono, type MakeHonoServerReturnT } from '@repo/infra-back/all'
import { PostgresJsDatabase, drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import { envBackMain } from '../env/envBackMain'
import { drizzleLogger } from './db/drizzleLogger'
import { dbTables } from './db/schema/dbTables'
import { circuitsRoute } from './modules/circuits/routes/circuits.route'
import { circuitsService } from './modules/circuits/service/circuits.service'



type SingleMainDataT = {
  appServer: MakeHonoServerReturnT | undefined
  makeRoute: OpenApiRouteReturnT | undefined
  db: PostgresJsDatabase<typeof dbTables> | undefined
  dbConnection: ReturnType<typeof postgres> | undefined
}

const single: SingleMainDataT = {
  appServer: undefined,
  makeRoute: undefined,
  db: undefined,
  dbConnection: undefined,
}


export const main = {

  makeRoute() {
    if (!single.makeRoute) {
      single.makeRoute = openApiRoute()
    }
    return single.makeRoute
  },

  makeRoutes() {
    return [
      ...circuitsRoute(circuitsService, this.makeRoute()),
    ]
  },

  makeServer() {
    if (!single.appServer) {
      single.appServer = openApiServerHono().makeServer({
        routes: this.makeRoutes(),
        config: { port: envBackMain.SERVER_PORT },
      })
    }
    return single.appServer
  },

  dbConnection() {
    if (!single.dbConnection) {
      single.dbConnection = postgres(envBackMain.DB_URL, {
        max: (envBackMain.DB_IS_MIGRATING || envBackMain.DB_IS_SEEDING) ? 1 : 5,
        onnotice: envBackMain.DB_IS_SEEDING ? () => {} : undefined,
        debug: false,
      })
    }
    return single.dbConnection
  },

  makeDb() {
    if (!single.db) {
      single.db = drizzle({
        client: this.dbConnection(),
        schema: dbTables,
        casing: 'snake_case',
        logger: drizzleLogger,
      })
    }
    return single.db
  },
}


export const db = main.makeDb()
export const dbConnection = main.dbConnection()


export default main.makeServer()
