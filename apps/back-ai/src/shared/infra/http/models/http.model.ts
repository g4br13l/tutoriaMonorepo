import type { HttpMethodT } from './httpMethods.model'
import type { HttpStatusCodeT } from './httpStatus.model'



export type HttpExecutionContextT = {
  waitUntil: (promise: Promise<unknown>) => void
  passThroughOnException: () => void
  props: unknown
}

export type HttpFetchT = (
  request: Request,
  env: HttpEnvT,
  executionCtx: HttpExecutionContextT,
) => Promise<Response> | Response


export type HttpEnvT = {
  Bindings?: object | undefined
  Variables?: object | undefined
}

export type HttpEndpointT = {
  input: unknown
  output: unknown
  outputFormat: string
  status: HttpStatusCodeT
}

export type HttpBasePathT = string

export type HttpSchemaT = {
  [Path: string]: {
    [Method: `$${Lowercase<string>}`]: HttpEndpointT
  }
}

export type HttpRouteDef<CtxT> =
  (method: HttpMethodT, path: string, ctx: CtxT) => unknown

export type HttpAppInternalFnsT<CtxT> = Record<'getInter' | 'post', HttpRouteDef<CtxT>>
