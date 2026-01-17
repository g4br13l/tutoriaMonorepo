import { OpenAPIHono } from '@hono/zod-openapi'
import type { Context, Env } from 'hono'

import { openApiScalarDoc } from './openApi/openApiScalarDoc'
import { type HonoPinoBindingsT, honoPinoLogger } from '../pinoLogger/honoPinoLogger'
import notFound from '../../../utils/honoUtils/httpResponses/notFound'
import { onError } from '../../../utils/honoUtils/httpResponses/onError'
import type { HttpContentfulStatusCodeT } from '../../../utils/http/httpStatus.model'
import type { AppRequestT, AppResponseT, AppContextT, AppRouteT, AppServerConfigT } from '../../httpServerPorts/httpServer.port'



// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export type HonoAppT<TEnv extends Env = Env> = OpenAPIHono<TEnv, {}, '/'>
export type HonoOpenApiAppT = HonoAppT<HonoPinoBindingsT>



export function honoServer() {

  /** Hono Adapter - converts Hono context to unified AppContext */

  function createAppRequestFromHono(c: Context): AppRequestT {
    return {
      raw: c.req.raw,
      param: (key) => c.req.param(key),
      params: () => c.req.param() as Record<string, string>,
      query: (key) => c.req.query(key),
      queryAll: () => c.req.query() as Record<string, string>,
      header: (key) => c.req.header(key),
      json: <T>() => c.req.json<T>(),
      text: () => c.req.text(),
    }
  }

  function createAppResponseFromHono(c: Context): AppResponseT {
    const headers: Record<string, string> = {}
    const res: AppResponseT = {
      json: (data, status: HttpContentfulStatusCodeT = 200) => c.json(data, status, headers),
      text: (data, status: HttpContentfulStatusCodeT = 200) => c.text(data, status, headers),
      html: (data, status: HttpContentfulStatusCodeT = 200) => c.html(data, status, headers),
      redirect: (url, status = 302) => c.redirect(url, status),
      header: (key, value) => {
        headers[key] = value
        return res
      },
    }
    return res
  }

  function createAppContextFromHono(c: Context): AppContextT {
    return {
      req: createAppRequestFromHono(c),
      res: createAppResponseFromHono(c),
    }
  }

  function makeRoute() {
    return new OpenAPIHono<HonoPinoBindingsT>({ strict: false })
  }


  /** Server Factory */

  type OpenApiServerAppPropsT = {
    routes: AppRouteT[]
    config: AppServerConfigT
  }


  function makeHonoServer({
    routes,
    config: {
      port = 3000,
      useErrorResAsJson = true,
      useNotFoundResAsJson = true,
      useLogger = true,
    },
  }: OpenApiServerAppPropsT) {

    const app = makeRoute()
    openApiScalarDoc().make(app)

    if (useLogger) honoPinoLogger().make(app)

    routes.forEach((route) => {
      app[route.method](route.path, async (c) => {
        const ctx = createAppContextFromHono(c)
        return await route.fn(ctx) as Response
      })
    })

    if (useErrorResAsJson) app.notFound(notFound)
    if (useNotFoundResAsJson) app.onError(onError)

    return {
      port: port ?? 3000,
      fetch: app.fetch,
    }
  }

  return { makeHonoServer, makeRoute }
}



