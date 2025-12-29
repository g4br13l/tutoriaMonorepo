import type { PinoLogger } from 'hono-pino'
import type { HttpFetchT } from './models/http.model'
import type { LoggerReturnT } from '../../logger/logger'
import { httpHonoAdap } from './httpHono.adap'



export type AppBindingsT = {
  Variables: {
    logger: PinoLogger
  }
}

// type OpenApiHonoAppT = OpenAPIHono<AppBindingsT, {}, '/'>


type HttpClientInT = {
  lib: 'hono' | 'express' | 'fastify'
}

type HttpClientOutT = {
  use: (logger: LoggerReturnT) => void
  fetch: HttpFetchT
  get: unknown
}


export function httpAppPort({ lib }: HttpClientInT): HttpClientOutT {


  const buildHonoApp = () => {

    /* const httpHonoAdapResponse = {
      ...httpHonoAdapt().build(),

    } */

    return httpHonoAdap().make()
  }


  if (lib === 'hono')
    return buildHonoApp()

  return buildHonoApp()
}

