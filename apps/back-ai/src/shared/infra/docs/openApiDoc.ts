import type { OpenAPIGeneratorConfigure, OpenAPIHono, OpenAPIObjectConfigure } from '@hono/zod-openapi'
import type { Env } from 'hono'

import { Hono } from 'hono'



/* const honoApp = new Hono()

type HonoAppT2 = typeof honoApp

type ExpressAppT = unknown

type HonoAppT = {
  doc: (
    path: string,
    // configureObject: {
    openAPIObjectConfigure: OpenAPIObjectConfigure<Env, typeof path>,
    configureGenerator?: OpenAPIGeneratorConfigure<Env, typeof path>
    // }
  ) => any
} */


export function openApiDoc(app: OpenAPIHono) {


  const buildHono = () => {

    app.doc('/doc', {
      openapi: '3.0.0',
      info: {
        version: '1.0.0',
        title: 'My API',
      },
    })
  }

  return { buildHono }
}
