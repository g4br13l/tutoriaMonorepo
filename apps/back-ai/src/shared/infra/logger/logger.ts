import { pinoLogger } from 'hono-pino'



// type LoggerInT = undefined

type LoggerOutT = unknown


export function logger(): LoggerOutT {

  return pinoLogger()
}

export type LoggerReturnT = ReturnType<typeof logger>

