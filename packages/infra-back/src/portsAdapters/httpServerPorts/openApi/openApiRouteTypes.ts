import type { ZodType, z } from 'zod'
import type { OpenApiResponseConfigT, OpenApiRouteConfigT } from './openApiRoute.port'



/** Media type for content negotiation */
export type OpenApiMediaTypeT = 'application/json' | 'text/plain' | 'text/html' | (string & {})


/** Schema with OpenAPI metadata */
export type OpenApiSchemaT = { schema: ZodType<unknown> }



/** Extract the status codes defined in a route's responses. */
export type ExtractResponsesStatusCodesT<TConfig extends OpenApiRouteConfigT> =
  TConfig['responses'] extends infer R
    ? R extends Record<infer K, OpenApiResponseConfigT>
      ? K extends number ? K : K extends `${infer N extends number}` ? N : never
      : never
    : never


/** Extract JSON response type for a specific status code. */
export type ExtractJsonResponseForStatusT<
  TConfig extends OpenApiRouteConfigT,
  TStatus extends number,
> =
  TConfig['responses'][TStatus] extends { content: infer C }
    ? C extends { 'application/json': { schema: ZodType } }
      ? z.output<C['application/json']['schema']>
      : never
    : never


