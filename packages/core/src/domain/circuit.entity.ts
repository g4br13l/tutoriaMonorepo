import type { ConstDataT } from '../types/genericTypes'



export function circuitEntity() {

  const circuitStatus = [
    {
      id: 1,
      name: 'indisponível',
      label: 'indisponível',
      tags: ['off'],
    },
    {
      id: 2,
      name: 'anunciado',
      label: 'anunciado',
      tags: ['on'],
    },
    {
      id: 3,
      name: 'confirmado',
      label: 'confirmado',
      tags: ['on'],
    },
    {
      id: 4,
      name: 'agendado',
      label: 'agendado',
      tags: ['on'],
    },
  ] as const satisfies Readonly<ConstDataT<'on' | 'off'>[]>

  type CircuitStatusT = typeof circuitStatus
  type CircuitStatusIdT = CircuitStatusT[number]['id']


  function getStatusById(searchId: CircuitStatusIdT) {

    const res = circuitStatus.find((c) => c.id === searchId)
    return res as CircuitStatusT[number]
  }


  return { circuitStatus, getStatusById }
}



export type CircuitStatusT = ReturnType<typeof circuitEntity>['circuitStatus'][number]


export type CircuitT = {
  id: string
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
