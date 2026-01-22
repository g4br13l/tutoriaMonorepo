import type { CircuitStatusT } from './circuitStatus.entity'



// export function circuitEntity() {}


export type CircuitT = {
  id?: string
  publicExam?: string
  title: string
  roles?: number
  salary: number
  subjects?: number // disciplinas
  phases?: number
  status: CircuitStatusT
  questions?: number
  career?: string
}
