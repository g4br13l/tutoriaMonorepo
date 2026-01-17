import type { ZodType } from 'zod'



export const jsonContent = <T extends ZodType>(schema: T, description: string) => {
  return {
    content: {
      'application/json': {
        schema,
      },
    },
    description,
  }
}


/**
 * Helper to create a typed response entry with a specific status code.
 * This preserves the literal type of the status code for full type inference.
 *
 * @example
 * ```ts
 * const responses = {
 *   ...jsonResponse(200, userSchema, 'User found'),
 *   ...jsonResponse(404, errorSchema, 'User not found'),
 * }
 * // Type: { 200: { content: ..., description: ... }, 404: { content: ..., description: ... } }
 * ```
 */
export const jsonResponse = <
  TStatus extends number,
  TSchema extends ZodType,
>(
  status: TStatus,
  schema: TSchema,
  description: string,
): { [K in TStatus]: { content: { 'application/json': { schema: TSchema } }, description: string } } => {
  return {
    [status]: {
      content: {
        'application/json': {
          schema,
        },
      },
      description,
    },
  } as { [K in TStatus]: { content: { 'application/json': { schema: TSchema } }, description: string } }
}
