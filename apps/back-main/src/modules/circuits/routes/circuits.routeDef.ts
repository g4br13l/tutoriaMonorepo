import type { CircuitT } from '@repo/core/all'
import { httpCodes, jsonContent } from '@repo/infra-back/all'
import z from 'zod'



const CircuitStatusSchema = z.union([
  z.object({
    id: z.literal(1),
    name: z.literal('indisponível'),
    label: z.literal('indisponível'),
    tags: z.tuple([z.literal('off')]),
  }),
  z.object({
    id: z.literal(2),
    name: z.literal('anunciado'),
    label: z.literal('anunciado'),
    tags: z.tuple([z.literal('on')]),
  }),
  z.object({
    id: z.literal(3),
    name: z.literal('confirmado'),
    label: z.literal('confirmado'),
    tags: z.tuple([z.literal('on')]),
  }),
  z.object({
    id: z.literal(4),
    name: z.literal('agendado'),
    label: z.literal('agendado'),
    tags: z.tuple([z.literal('on')]),
  }),
])


const CircuitSchema = z.object({
  id: z.string(),
  title: z.string(),
  salary: z.number(),
  status: CircuitStatusSchema,
})



export function circuitsRouteDef() {

  const circuitTags = ['Circuit']

  return {

    getAll: {
      tags: circuitTags,
      summary: 'Lists all Circuits',
      description: 'Lists all Circuits paginated',
      request: undefined,
      responses: {
        [httpCodes.OK]: jsonContent<z.ZodType<CircuitT[] | undefined>>(
          z.optional(z.array(CircuitSchema)),
          'Retrieve all the circuit data',
        ),
      },
    },

    getById: {
      tags: circuitTags,
      summary: 'Get Circuit by Id',
      description: '',
      request: {
        params: z.object({
          id: z.string().openapi({ param: { name: 'id', in: 'path' } }),
        }),
      },
      responses: {
        [httpCodes.OK]: jsonContent<z.ZodType<CircuitT | undefined>>(
          z.optional(CircuitSchema),
          'Retrieve all the circuit data',
        ),
      },
    },

  } as const
}
