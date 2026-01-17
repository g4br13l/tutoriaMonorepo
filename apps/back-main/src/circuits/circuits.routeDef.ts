import type { CircuitT } from '@repo/core/domain'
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



export function circuitsRouteDef() {

  const circuitTags = ['Circuit']

  return {

    getAll: {
      tags: circuitTags,
      summary: 'Lists all Circuits',
      description: 'Lists all Circuits paginated',
      request: undefined,
      responses: {
        // Use literal 200 instead of [httpCodes.OK] to preserve type inference
        [httpCodes.OK]: jsonContent<z.ZodType<CircuitT[]>>(
          z.array(z.object({
            id: z.string(),
            title: z.string(),
            salary: z.number(),
            status: CircuitStatusSchema,
          })),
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
          id: z.string().openapi({
            param: { name: 'id', in: 'path' },
            example: '10',
          }),
        }),
      },
      responses: {
        // Use literal 200 instead of [httpCodes.OK] to preserve type inference
        [httpCodes.OK]: jsonContent(
          z.object({
            id: z.string().openapi({
              param: { name: 'id', in: 'path' },
              example: '10',
            }),
            name: z.string().openapi({ example: 'Police guard Public Exam' }),
          }),
          'Retrieve all the circuit data',
        ),
      },
    },

  } as const
}
