import type { HttpMethodT } from '../../../../shared/infra/portsAdapters/http/models/httpMethods.model'
import { Hono } from 'hono'



export type HttpRouteT/* <Tfn> */ = {
  method: HttpMethodT
  path: string
  fn: ((...args: unknown[]) => unknown) | ((args: unknown) => unknown)
}


export function honoApp() {

  function make() {

    const app = new Hono()
    return app
  }

  return { make }
}


// export function

