import type { Hook } from '@hono/zod-openapi'
import type { HttpMappedHandlerPortT, HttpRequestT, HttpRouteDefPortT } from '../httpRoute.port'
import type { HonoAppOpenApiT, HonoAppLogT } from './honoTypes'
import { OpenAPIHono } from '@hono/zod-openapi'



type RouteParamT<TRoute extends HttpRouteDefPortT = HttpRouteDefPortT> = {
  def: TRoute
  hand: HttpMappedHandlerPortT<TRoute>
}

export function honoZodOpenApiAdap() {

  // eslint-disable-next-line ts/no-explicit-any
  const defaultHookVal: Hook<any, any, any, any> | undefined = undefined

  function makeRoutesOpen() {

    return new OpenAPIHono<HonoAppLogT>({
      strict: false,
      defaultHook: defaultHookVal,
    })
  }

  function makeRoutes<TRoute extends HttpRouteDefPortT>(
    app: HonoAppOpenApiT,
    route: RouteParamT<TRoute>,
    basePath?: string,
  ) {

    // eslint-disable-next-line ts/no-explicit-any
    const routeDef = { ...route.def, path: `${basePath} ${route.def.path}` } as any

    app.openapi(routeDef, async (c) => {

      const req: HttpRequestT = {
        params: c.req.valid('param' as unknown as never),
        query: c.req.valid('query' as unknown as never),
        body: c.req.valid('json' as unknown as never),
      }
      const res = await route.hand(req as unknown as never)
      return c.json(res.body, res.status)
    })
    return app
  }
}

