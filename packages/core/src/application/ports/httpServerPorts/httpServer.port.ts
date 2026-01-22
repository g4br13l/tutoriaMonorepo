import type { HttpMethodT } from '../../../models/http/httpMethods.model'
import type { HttpContentfulStatusCodeT, RedirectStatusCodeT } from '../../../models/http/httpStatus.model'



/** Unified HTTP Context (Port - framework agnostic) */

export type AppRequestT = {
  /** Raw request object */
  raw: Request
  /** Get URL path parameter */
  param: (key: string) => string | undefined
  /** Get all URL path parameters */
  params: () => Record<string, string>
  /** Get query string parameter */
  query: (key: string) => string | undefined
  /** Get all query string parameters */
  queryAll: () => Record<string, string>
  /** Get request header */
  header: (key: string) => string | undefined
  /** Parse JSON body */
  json: <T = unknown>() => Promise<T>
  /** Parse text body */
  text: () => Promise<string>
}

export type AppResponseT = {
  /** Send JSON response */
  json: <T>(data: T, status?: HttpContentfulStatusCodeT) => AppResponseResultT
  /** Send text response */
  text: (data: string, status?: HttpContentfulStatusCodeT) => AppResponseResultT
  /** Send HTML response */
  html: (data: string, status?: HttpContentfulStatusCodeT) => AppResponseResultT
  /** Redirect to URL */
  redirect: (url: string, status?: RedirectStatusCodeT) => AppResponseResultT
  /** Set response header (chainable) */
  header: (key: string, value: string) => AppResponseT
}

/** Opaque response result - actual type depends on adapter */
export type AppResponseResultT = unknown

/** Unified context passed to route handlers */
export type AppContextT = {
  req: AppRequestT
  res: AppResponseT
}

/** Route handler function signature (framework agnostic) */
export type AppHandlerFnT = (ctx: AppContextT) => AppResponseResultT | Promise<AppResponseResultT>

export type AppRouteT = {
  method: HttpMethodT
  path: string
  fn: AppHandlerFnT
}

export type AppServerConfigT = {
  port: number
  useErrorResAsJson?: boolean
  useNotFoundResAsJson?: boolean
  useLogger?: boolean
}
