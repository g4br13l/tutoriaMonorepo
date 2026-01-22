import { httpCodes } from '@repo/infra-back/all'
import type { CircuitsRoutesPortT } from '../circuits.port'
import { circuitsRouteDef } from './circuits.routeDef'



export const circuitsRoute: CircuitsRoutesPortT = (circuitsService, makeRoute) => {

  const def = circuitsRouteDef()

  return [

    makeRoute.get('/circuits', def.getAll, (_, res) => {

      const circuits = circuitsService().getAll()
      return res.json(circuits, httpCodes.OK)
    }),


    makeRoute.get('/circuits/{id}', def.getById, (ctx, res) => {

      const { id } = ctx.valid.params
      const circuit = circuitsService().getById(id)
      return res.json(circuit, httpCodes.OK)
    }),

  ]

}
