import type { ZodType } from 'zod'
import { jsonContent } from './jsonContent'



export const jsonContentRequired = <T extends ZodType>(schema: T, description: string) => {
  return {
    ...jsonContent(schema, description),
    required: true,
  }
}
