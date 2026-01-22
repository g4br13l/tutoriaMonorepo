import type { CircuitStatusT } from '@repo/core/all'



export const circuitStatusTbData = [
  {
    name: 'indisponível',
    label: 'indisponível',
    tags: ['off'],
  },
  {
    name: 'anunciado',
    label: 'anunciado',
    tags: ['on'],
  },
  {
    name: 'confirmado',
    label: 'confirmado',
    tags: ['on'],
  },
  {
    name: 'agendado',
    label: 'agendado',
    tags: ['on'],
  },
] satisfies Omit<CircuitStatusT, 'id'>[]



