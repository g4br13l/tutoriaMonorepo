import { circuitsData } from '@repo/infra-back/all'
import type { CircuitsServicePortT } from '../circuits.port'
import type { CircuitT } from '@repo/core/all'



export const circuitsService: CircuitsServicePortT = () => {


  function getAll() {
    const circuits = circuitsData().getAll()
    return circuits
  }


  function getById(id: CircuitT['id']) {

    const circuits = circuitsData().getAll()
    const circuit = circuits?.find((c) => c.id === id)
    return circuit
  }

  return { getAll, getById }
}


