import type { ZodType } from 'zod'
import {
  OpenApiGeneratorV3,
  OpenAPIRegistry,
} from '@asteasolutions/zod-to-openapi'



export const oneOf = <T extends ZodType>(schemas: T[]) => {

  const registry = new OpenAPIRegistry()

  schemas.forEach((schema, index) => {
    registry.register(index.toString(), schema)
  })

  const generator = new OpenApiGeneratorV3(registry.definitions)
  const components = generator.generateComponents()

  return components.components?.schemas ? Object.values(components.components!.schemas!) : []
}



export const jsonContentOneOf = <T extends ZodType>(schemas: T[], description: string) => {
  return {
    content: {
      'application/json': {
        schema: {
          oneOf: oneOf(schemas),
        },
      },
    },
    description,
  }
}
