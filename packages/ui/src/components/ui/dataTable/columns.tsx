'use client'

import type { ColumnDef } from '@tanstack/react-table'



type ConstDataT<TagsT = string> = {
  id: number
  name: string
  label: string
  tags?: TagsT[] | readonly TagsT[]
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
    name: 'disponível',
    label: 'disponível',
    tags: ['on'],
  },
  {
    id: 3,
    name: 'anunciado',
    label: 'anunciado',
    tags: ['on'],
  },
  {
    id: 4,
    name: 'marcado',
    label: 'marcado',
    tags: ['on'],
  },
] as const satisfies Readonly<ConstDataT<'on' | 'off'>[]>

export type CircuitStatusT = typeof circuitStatus



export type CircuitT = {
  id: number
  career: string
  title: string
  rolesNum: number
  subjectsNum: number // número de disciplinas
  sessionNum: number
  salary: number
  status: CircuitStatusT
}



export const Columns: ColumnDef<CircuitT>[] = [
  {
    accessorKey: 'career',
    header: 'Career',
  },
  {
    accessorKey: 'title',
    header: 'Title',
  },
  {
    accessorKey: 'roles',
    header: 'Roles',
  },
]
