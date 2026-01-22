


export function circuitStatusEntity() {


  type CircuitStatusBaseT<TTags = string> = {
    id?: number
    name: string
    label: string
    tags?: TTags[] | readonly TTags[]
  }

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
  ] as const satisfies Readonly<CircuitStatusBaseT<'on' | 'off'>[]>


  type CircuitStatusT = typeof circuitStatus
  type CircuitStatusIdT = CircuitStatusT[number]['id']

  function getStatusById(searchId: CircuitStatusIdT) {

    const res = circuitStatus.find((c) => c.id === searchId)
    return res as CircuitStatusT[number]
  }


  function getEachProp() {
    return {
      names: circuitStatus.map((s) => s.name),
      labels: circuitStatus.map((s) => s.label),
      tags: circuitStatus.map((s) => s.tags ?? ['on', 'off']),
    }
  }


  return { circuitStatus, getStatusById, getEachProp }
}



export type CircuitStatusT = ReturnType<typeof circuitStatusEntity>['circuitStatus'][number]
