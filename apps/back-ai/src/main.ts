import type { MakeRouteDefT } from './shared/infra/http/models/http.portDef'
import { Hono } from 'hono'
import { documentRoute } from './modules/document/implementation/route/hono/document.route'



// const logger = buildLogger()
// const app = httpAppPort({ lib: 'hono' })
// app.use(logger())
// export default app
// export type AppT = typeof app // RPC-like trick
// const test: AppT = { }


const routes: MakeRouteDefT[] = [
  { hono: documentRoute() },
]


const app = new Hono()
app.route('/document', documentRoute())

export default {
  port: 3200,
  fetch: app.fetch,
}
