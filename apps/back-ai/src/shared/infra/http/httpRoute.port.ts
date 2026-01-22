import type { z, ZodJSONSchema } from 'zod'
import type { ErrResT } from '../../../core/validation/response'
import type { HttpMethodT } from './models/httpMethods.model'
import type { HttpValidStatusCodeT } from './models/httpStatus.model'



export type HttpRequestT<TBody = object> = {
  params: Record<string, string>
  query: Record<string, string>
  body: TBody extends object ? TBody : undefined
}

export type HttpResponseT<
  Tbody, // extends object | undefined,
  TStatus extends HttpValidStatusCodeT = HttpValidStatusCodeT,
  TMsg extends string | ErrResT = string | ErrResT,
> = Promise<
  | { status: TStatus, body?: Tbody, msg: TMsg } |
  { status: TStatus, body: Tbody, msg?: TMsg }
>

type HttpRequestDefT = {
  body: {
    required?: boolean
    content: {
      'application/json': {
        schema: ZodJSONSchema // ZodSchema // ZodJSONSchema
      }
    }
    description?: string
  }
}

type HttpResponseDefT = {
  content: {
    'application/json': {
      schema: ZodJSONSchema // ZodSchema // ZodJSONSchema
    }
  }
  description: string
}


// Defines the input and output types for route definitions in [fileName].routeDef.ts files.
export type HttpRouteDefPortT = {
  tags: string[] // TRouteConfig['tags']
  method: HttpMethodT // TRouteConfig['method']
  path: string // TRouteConfig['path']
  request?: HttpRequestDefT
  responses: Partial<{
    [statusCode in HttpValidStatusCodeT]: HttpResponseDefT
  }>
}

// Defines the input and output types of route handlers in [fileName].routes.ts files.
export type HttpHandlerPortT<TReq = unknown, TRes = unknown> =
  (req: TReq extends object ? HttpRequestT<TReq> : undefined) =>
  /* Promise< */TRes extends object ? HttpResponseT<TRes> : void /* > */


type ExtractResponseDefSchemaT<
  TRouteDef extends HttpRouteDefPortT,
  TStatusDef extends keyof TRouteDef['responses'] = keyof TRouteDef['responses'],
> =
  TRouteDef['responses'][TStatusDef] extends HttpResponseDefT
    ? z.infer<
      TRouteDef['responses'][TStatusDef]['content']['application/json']['schema']
    >
    : never


export type HttpMappedHandlerPortT<
  TRouteDef extends HttpRouteDefPortT = HttpRouteDefPortT,
  TStatusDef extends keyof TRouteDef['responses'] = keyof TRouteDef['responses'],
> = (
  req: HttpRequestT<TRouteDef['request'] extends HttpRequestDefT
    ? z.infer<TRouteDef['request']['body']['content']['application/json']['schema']>
    : undefined
  >,
) => HttpResponseT<
  ExtractResponseDefSchemaT<TRouteDef, TStatusDef>,
  TStatusDef extends HttpValidStatusCodeT ? TStatusDef : never
>

export type HttpMappedRoutesDefPortT<
  TRoutesDef extends { [K in keyof TRoutesDef]: TRoutesDef[K] },
> = {
  [K in keyof TRoutesDef]: HttpMappedHandlerPortT<TRoutesDef[K]>
}


export type HttpMappedRoutesHandPortT<
  TRoutesDef extends { [K in keyof TRoutesDef]: TRoutesDef[K] },
> = {
  [K in keyof TRoutesDef]: TRoutesDef[K]
}
