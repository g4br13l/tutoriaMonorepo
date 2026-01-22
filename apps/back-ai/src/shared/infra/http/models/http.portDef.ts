


// export type HttpPortDefT = /* <TRoute> */(httpLib: 'hono' | 'express') => unknown /* TRoute */

import type { HonoAppT } from '../hono/honoTypes'


/* export type HttpPortDefT = () => {
  make: (httpLib: 'hono' | 'express') => unknown
} */

/* export type HttpPortDefT = ({ httpLib }: { httpLib: 'hono' | 'express' }) => {
  make: unknown
} */


export type RouteLibT =
  { hono: HonoAppT } |
  { express: 'ExpressRouteToBeDefinedT' }


export type MakeRouteDefT = {
  path: string
  /* hono?: HonoAppT
  express?: 'ExpressRouteToBeDefinedT' */
}


export function makeHonoRoute({ hono }: MakeRouteDefT & { hono: HonoAppT }) {

  return hono
}


export function makeExpressRoute({ express }: MakeRouteDefT & { express: 'ExpressRouteDefT' }) {

  return express
}

/* export function makeRoute({ hono, express }: HttpRouteDefPropsT) {

  return hono
    ? hono as typeof hono
    : express as typeof express
} */

// export type HttpRouteDefT = typeof makeRoute
