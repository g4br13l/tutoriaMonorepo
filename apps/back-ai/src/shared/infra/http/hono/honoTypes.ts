import type { OpenAPIHono } from '@hono/zod-openapi'
import type { Hono } from 'hono'
import type { PinoLogger } from 'hono-pino'
import type { BlankEnv, BlankSchema } from 'hono/types'



export type HonoAppT = Hono<BlankEnv, BlankSchema, '/'>

export type HonoAppLogT = {
  Variables: {
    logger: PinoLogger
  }
}

export type HonoAppOpenApiT = OpenAPIHono<HonoAppLogT>

export type HonoOpenApiAppPortT = () => HonoAppOpenApiT
