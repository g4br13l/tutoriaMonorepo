/**
 * @module
 * HTTP Status utility.
 */
export type HttpInfoStatusCodeT = 100 | 101 | 102 | 103
export type HttpSuccessStatusCodeT = 200 | 201 | 202 | 203 | 204 | 205 | 206 | 207 | 208 | 226
export type HttpDeprecatedStatusCodeT = 305 | 306
export type RedirectStatusCodeT
  = 300 | 301 | 302 | 303 | 304 | HttpDeprecatedStatusCodeT | 307 | 308
export type HttpClientErrorStatusCodeT = 400 | 401 | 402 | 403 | 404 | 405 | 406 | 407 | 408 | 409
  | 410 | 411 | 412 | 413 | 414 | 415 | 416 | 417 | 418 | 421 | 422 | 423 | 424 | 425 | 426 | 428
  | 429 | 431 | 451
export type HttpServerErrorStatusCodeT
  = 500 | 501 | 502 | 503 | 504 | 505 | 506 | 507 | 508 | 510 | 511
/**
 * `UnofficialStatusCode` can be used to specify an unofficial status code.
 * @example
 *
 * ```ts
 * app.get('/unknown', (c) => {
 *   return c.text("Unknown Error", 520 as UnofficialStatusCode)
 * })
 * ```
 */

export type HttpUnOfficalStatusCodeT = -1
/**
 * If you want to use an unofficial status, use `UnofficialStatusCode`.
 */
export type HttpStatusCodeT
  = HttpInfoStatusCodeT | HttpSuccessStatusCodeT | RedirectStatusCodeT
    | HttpClientErrorStatusCodeT | HttpServerErrorStatusCodeT
export type HttpContentlessStatusCodeT = 101 | 204 | 205 | 304
export type HttpContentfulStatusCodeT = Exclude<HttpStatusCodeT, HttpContentlessStatusCodeT>
export type HttpValidStatusCodeT = Exclude<HttpStatusCodeT, HttpContentlessStatusCodeT>
