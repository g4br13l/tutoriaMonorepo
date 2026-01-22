import type { CircuitT, OpenApiRouteDefinitionT, OpenApiRouteReturnT } from '@repo/core/all'



export type CircuitsServicePortT = () => {
  getAll: () => CircuitT[] | undefined
  getById: (id: CircuitT['id']) => CircuitT | undefined
}

export type CircuitsRoutesPortT = (
  circuitsService: CircuitsServicePortT,
  makeRoute: OpenApiRouteReturnT,
) => OpenApiRouteDefinitionT[]
