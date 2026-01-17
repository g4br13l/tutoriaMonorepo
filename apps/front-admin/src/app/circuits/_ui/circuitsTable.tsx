'use server'

import type { CircuitT } from '@repo/core/domain'
import type { CustomColumnDefT } from '@repo/ui/components'
import { CircuitTableBody, DataTable } from '@repo/ui/components'



type CircuitsTablePropsT = {
  data: CircuitT[]
}



export async function CircuitsTable({ data }: CircuitsTablePropsT) {

  const circuitsCols: CustomColumnDefT<CircuitT, unknown>[] = [
    {
      accessorKey: 'id',
      header: 'id',
    },
    {
      accessorKey: 'publicExam',
      header: 'Concurso',
    },
    {
      accessorKey: 'title',
      header: 'Título',
    },
    {
      accessorKey: 'roles',
      header: 'Vagas',
    },
    {
      accessorKey: 'salary',
      header: 'salário',
      formatter: 'currency',
    },
    {
      accessorKey: 'subjects',
      header: 'Disciplinas',
    },
    {
      accessorKey: 'phases',
      header: 'Fases',
    },
    {
      accessorKey: 'questions',
      header: 'Questões',
    },
    {
      accessorKey: 'status',
      header: 'status',
      formatter: 'objLabel',
    },
    {
      accessorKey: 'career',
      header: 'Carreira',
    },
  ]


  return (

    <div>

      <DataTable
        body={CircuitTableBody}
        columns={circuitsCols}
        data={data}
        perPage={4}
        filterCols={['title', 'publicExam']}
      />

    </div>

  )
}

