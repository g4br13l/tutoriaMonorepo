import { openApiRoute, openApiServerHono, type MakeHonoServerReturnT, type OpenApiRouteReturnT } from '@repo/infra-back/all'

import { backMainEnv } from '../env/backMainEnv'
import { circuitRoutes } from './circuits/circuits.route'



type SingleMainDataT = {
  appServer: MakeHonoServerReturnT | undefined
  makeRoute: OpenApiRouteReturnT | undefined
}

const single: SingleMainDataT = {
  appServer: undefined,
  makeRoute: undefined,
}



const main = {

  makeServer() {
    if (!single.appServer) {
      single.appServer = openApiServerHono().makeServer({
        routes: circuitRoutes(),
        config: { port: backMainEnv.SERVER_PORT },
      })
    }
    return single.appServer
  },

  makeRoute() {
    if (!single.makeRoute) {
      single.makeRoute = openApiRoute()
    }
    return single.makeRoute
  },
}


export const makeRoute = main.makeRoute()
export default main.makeServer()
