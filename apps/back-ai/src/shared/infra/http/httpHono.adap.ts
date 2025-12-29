import { OpenAPIHono } from '@hono/zod-openapi'
import { notFound, onError } from 'stoker/middlewares'



function getSingleHttpHonoApp() {

  let app

  if (!app) {

    app = new OpenAPIHono()
  }
  return app
}


export function httpHonoAdap() {

  const buildHttpPrevents = (app: OpenAPIHono) => {

    app.notFound(notFound)
    app.onError(onError)
  }

  /* const get = <CTX>(method: HttpMethodT, path: string, fn: (c: Context) => any) => {

    const app = getSingleHttpHonoApp()
    const res = app.get(path, fn)
  } */


  const buildRoutes = (app: OpenAPIHono) => {

    app.get('/', (c) => {

      return c.json({
        id: 1,
        response: 'Some AI response',
      })
    })

    app.get('/error', () => {

      throw new Error('New error')
    })

    buildHttpPrevents(app)
  }

  const make = () => {

    return getSingleHttpHonoApp()
  }

  // buildLogger()
  // buildRoutes(app)
  // buildHttpPrevents(app)
  // openApiDoc(app).buildHono()

  return { make, buildRoutes }
}

// type HonoAppT = typeof honoApp
// const httpAppType = hc<HonoAppT> // ('http://localhost')

