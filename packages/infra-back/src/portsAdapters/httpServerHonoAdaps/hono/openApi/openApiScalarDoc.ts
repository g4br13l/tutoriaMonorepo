import { Scalar } from '@scalar/hono-api-reference'
import packageJson from '../../../../../package.json'
import type { HonoOpenApiAppT } from '../httpServerHono.Adap'
import { rootEnv } from '../../../../../../../env/rootEnv'
import { createMarkdownFromOpenApi } from '@scalar/openapi-to-markdown'



export function openApiScalarDoc() {

  const openApiInfo = {
    title: 'Tutoria API docs',
    version: packageJson.version,
    description: 'Tutoria API endpoints and schemas.',
  }

  function makeScalarDoc(app: HonoOpenApiAppT) {

    app.get('/scalar', Scalar({
      url: '/doc',
      title: openApiInfo.title,
      theme: 'default',
      layout: 'modern',
      darkMode: true,
      defaultHttpClient: {
        targetKey: 'js',
        clientKey: 'fetch',
      },
    }))
    return app
  }


  async function makeMarkdownForLlms(app: HonoOpenApiAppT) {

    const openApiDoc = app.getOpenAPIDocument({
      openapi: '3.0.0',
      info: openApiInfo,
    })
    const openApiMd = await createMarkdownFromOpenApi(JSON.stringify(openApiDoc))
    app.get('/llms.txt', async (c) => c.text(openApiMd))
    return app
  }


  async function make(app: HonoOpenApiAppT) {

    if (rootEnv.ENVIRONMENT !== 'development') return app

    /** Generate and serve the Open API standard JSON */
    app = app.doc('/doc', {
      openapi: '3.0.0',
      info: openApiInfo,
    })

    app = makeScalarDoc(app)
    app = await makeMarkdownForLlms(app)
    return app
  }

  return { make }

}
