/* eslint-disable @typescript-eslint/no-explicit-any */

import type { z, ZodObject, ZodType } from 'zod'
import type {
  ExtractJsonResponseForStatusT,
  ExtractResponsesStatusCodesT,
  OpenApiMediaTypeT,
  OpenApiSchemaT,
} from './openApiRouteTypes'
import type { HttpMethodT } from '../../../../models/http/httpMethods.model'



/** Request body configuration */
export type OpenApiRequestBodyT = {
  description?: string
  content: Partial<Record<OpenApiMediaTypeT, OpenApiSchemaT>>
  required?: boolean
}

/** Response configuration per status code */
export type OpenApiResponseConfigT = {
  description: string
  content?: Partial<Record<OpenApiMediaTypeT, OpenApiSchemaT>>
}

/** Full route configuration (framework-agnostic) */
export type OpenApiRouteConfigT<
  TPath extends string = string,
  TResponses extends Record<
    number,
    OpenApiResponseConfigT
  > = Record<number, OpenApiResponseConfigT>,
> = {
  method: HttpMethodT
  path: TPath
  summary?: string
  description?: string
  tags?: string[]
  request?: {
    params?: ZodObject<any>
    query?: ZodObject<any>
    headers?: ZodObject<any>
    body?: OpenApiRequestBodyT
  }
  responses: TResponses
}

/** Factory function type (implemented by adapter) */
export type OpenApiRouteFactoryT = <
  TPath extends string,
  TConfig extends OpenApiRouteConfigT<TPath>,
>(
  config: TConfig,
) => TConfig


// ============================================================================
// Framework-Agnostic OpenAPI Context and Handler Types
// ============================================================================

/**
 * Extract validated input types from route config.
 * Infers types from Zod schemas defined in the route.
 */
export type OpenApiValidatedInputT<TConfig extends OpenApiRouteConfigT<any, any>> = {
  params: TConfig['request'] extends { params: ZodType }
    ? z.output<TConfig['request']['params']>
    : Record<string, never>
  query: TConfig['request'] extends { query: ZodType }
    ? z.output<TConfig['request']['query']>
    : Record<string, never>
  headers: TConfig['request'] extends { headers: ZodType }
    ? z.output<TConfig['request']['headers']>
    : Record<string, never>
  body: TConfig['request'] extends { body: { content: infer C } }
    ? C extends Record<string, { schema: ZodType }>
      ? z.output<C[keyof C]['schema']>
      : never
    : never
}


/**
 * Framework-agnostic context for OpenAPI route handlers.
 * Provides validated, typed access to request data.
 */
export type OpenApiContextT<TConfig extends OpenApiRouteConfigT<any, any>> = {
  /** Validated request inputs (params, query, headers, body) */
  valid: OpenApiValidatedInputT<TConfig>
  /** Raw request object */
  rawRequest: Request
}


/**
 * Framework-agnostic response builder.
 * The json() method is typed based on the route's response schema and status codes.
 */
export type OpenApiResponseBuilderT<TConfig extends OpenApiRouteConfigT<any, any>> = {
  json: <TStatus extends ExtractResponsesStatusCodesT<TConfig>>(
    data: ExtractJsonResponseForStatusT<TConfig, TStatus>,
    status: TStatus,
  ) => OpenApiResponseResultT
  text: (
    data: string,
    status?: ExtractResponsesStatusCodesT<TConfig>,
  ) => OpenApiResponseResultT
}

/** Opaque response type - actual implementation depends on adapter */
export type OpenApiResponseResultT = unknown


/**
 * Framework-agnostic handler function signature.
 * Receives typed context and a response builder typed to the route's response schema.
 *
 * Note: The constraint uses `any` to allow intersection types from factory functions.
 * The actual type safety comes from the factory function signatures.
 */
export type OpenApiHandlerFnT<
  TConfig extends OpenApiRouteConfigT<any, any> = OpenApiRouteConfigT,
> = (
  ctx: OpenApiContextT<TConfig>,
  res: OpenApiResponseBuilderT<TConfig>,
) => OpenApiResponseResultT | Promise<OpenApiResponseResultT>


/**
 * A complete route definition bundling config + handler.
 * This is what the application layer creates and passes to the adapter.
 */
export type OpenApiRouteDefinitionT<
  TPath extends string = string,
  TConfig extends OpenApiRouteConfigT<TPath> = OpenApiRouteConfigT<TPath>,
> = {
  config: TConfig
  handler: OpenApiHandlerFnT<TConfig>
}


type OpenApiRouteDefConfigT<TPath extends string = string> =
  Omit<OpenApiRouteConfigT<TPath>, | 'path'>

export type OpenApiRouteDocDefT<
  TConfig extends OpenApiRouteDefConfigT = OpenApiRouteDefConfigT,
> = {
  config: TConfig
  // handler: OpenApiHandlerFnT<TConfig>
}
