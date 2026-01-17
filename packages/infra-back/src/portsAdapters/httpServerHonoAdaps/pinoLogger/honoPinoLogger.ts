import { PinoLogger, pinoLogger } from 'hono-pino'
import { rootEnv } from '../../../../../../env/rootEnv'
import type { HonoAppT } from '../hono/httpServerHono.Adap'



export type HonoPinoBindingsT = {
  Variables: {
    logger: PinoLogger
  }
}


export function honoPinoLogger() {


  function make(app: HonoAppT<HonoPinoBindingsT>) {

    if (rootEnv.ENVIRONMENT === 'development') {

      app.use(pinoLogger({
        pino: {
          level: rootEnv.LOG_LEVEL ?? 'debug',
          transport: {
            target: 'pino-pretty',
            options: {
              colorize: true,
              colorizeObjects: true,
            },
          },
        },
        http: {
          reqId: () => crypto.randomUUID(),
        },
      }))
    }
    return app
  }

  return { make }
}
