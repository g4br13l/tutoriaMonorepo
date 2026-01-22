import { circuitStatusEntity, type CircuitT } from '@repo/core/all'



const getStatusById = circuitStatusEntity().getStatusById


export const circuitTbData = [
  {
    title: 'Polícia Civil - SP',
    salary: 4500,
    status: getStatusById(3),
  },
  {
    title: 'Polícia Rodoviária Federal',
    salary: 7800,
    status: getStatusById(4),
  },
] satisfies CircuitT[]
