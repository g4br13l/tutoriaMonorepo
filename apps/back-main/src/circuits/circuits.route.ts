import { circuitsData, httpCodes } from '@repo/infra-back/all'
import { makeRoute } from '../main'
import { circuitsRouteDef } from './circuits.routeDef'



export function circuitRoutes() {

  const def = circuitsRouteDef()

  return [


    makeRoute.get('/circuits', def.getAll, (ctx, res) => {

      const circuits = circuitsData().getAll()
      return res.json({ ...circuits }, httpCodes.OK)
    }),


    makeRoute.get('/circuits/{id}', def.getById, (ctx, res) => {

      const { id } = ctx.valid.params
      return res.json({ id, name: 'Police guard Public Exam' }, httpCodes.OK)
    }),

  ]

}
