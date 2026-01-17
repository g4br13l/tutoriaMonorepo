import type { OpenApiHandlerFnT, OpenApiRouteConfigT, OpenApiRouteDefinitionT } from './openApiRoute.port'

/**
 * Factory for creating OpenAPI route definitions (framework-agnostic).
 *
 * Creates route definitions that bundle config + handler with full type inference.
 * The adapter layer will convert these to framework-specific implementations.
 *
 * @example
 * ```ts
 * const route = openApiRouteFactory()
 *
 * const getUser = route.define(
 *   {
 *     method: 'get',
 *     path: '/users/{id}',
 *     request: { params: userParamsSchema },
 *     responses: { 200: { description: 'User', content: { ... } } },
 *   },
 *   (ctx, res) => {
 *     const { id } = ctx.valid.params // Fully typed!
 *     return res.json({ id, name: 'John' }, 200)
 *   }
 * )
 * ```
 */
export function openApiRoute() {

  /**
   * Define a route with its handler. Full type inference from config to handler.
   */
  function define<
    TPath extends string,
    const TConfig extends OpenApiRouteConfigT<TPath>,
  >(
    config: TConfig,
    handler: OpenApiHandlerFnT<TConfig>,
  ): OpenApiRouteDefinitionT<TPath, TConfig> {
    return { config, handler }
  }

  /**
   * Shorthand for GET routes with full type inference.
   *
   * The `const` modifier on TConfig preserves literal types for:
   * - Response status codes (200, 404, etc.)
   * - Zod schema types
   */
  function get<
    TPath extends string,
    const TConfig extends Omit<OpenApiRouteConfigT<TPath>, 'method' | 'path'>,
  >(
    path: TPath,
    config: TConfig,
    handler: OpenApiHandlerFnT<TConfig & { method: 'get', path: TPath }>,
  ): OpenApiRouteDefinitionT<TPath, TConfig & { method: 'get', path: TPath }> {
    const fullConfig = { ...config, method: 'get' as const, path }
    return { config: fullConfig, handler }
  }

  /**
   * Shorthand for POST routes with full type inference.
   */
  function post<
    TPath extends string,
    const TConfig extends Omit<OpenApiRouteConfigT<TPath>, 'method' | 'path'>,
  >(
    path: TPath,
    config: TConfig,
    handler: OpenApiHandlerFnT<TConfig & { method: 'post', path: TPath }>,
  ): OpenApiRouteDefinitionT<TPath, TConfig & { method: 'post', path: TPath }> {
    const fullConfig = { ...config, method: 'post' as const, path }
    return { config: fullConfig, handler }
  }

  /**
   * Shorthand for PUT routes with full type inference.
   */
  function put<
    TPath extends string,
    const TConfig extends Omit<OpenApiRouteConfigT<TPath>, 'method' | 'path'>,
  >(
    path: TPath,
    config: TConfig,
    handler: OpenApiHandlerFnT<TConfig & { method: 'put', path: TPath }>,
  ): OpenApiRouteDefinitionT<TPath, TConfig & { method: 'put', path: TPath }> {
    const fullConfig = { ...config, method: 'put' as const, path }
    return { config: fullConfig, handler }
  }

  /**
   * Shorthand for PATCH routes with full type inference.
   */
  function patch<
    TPath extends string,
    const TConfig extends Omit<OpenApiRouteConfigT<TPath>, 'method' | 'path'>,
  >(
    path: TPath,
    config: TConfig,
    handler: OpenApiHandlerFnT<TConfig & { method: 'patch', path: TPath }>,
  ): OpenApiRouteDefinitionT<TPath, TConfig & { method: 'patch', path: TPath }> {
    const fullConfig = { ...config, method: 'patch' as const, path }
    return { config: fullConfig, handler }
  }

  /**
   * Shorthand for DELETE routes with full type inference.
   */
  function del<
    TPath extends string,
    const TConfig extends Omit<OpenApiRouteConfigT<TPath>, 'method' | 'path'>,
  >(
    path: TPath,
    config: TConfig,
    handler: OpenApiHandlerFnT<TConfig & { method: 'delete', path: TPath }>,
  ): OpenApiRouteDefinitionT<TPath, TConfig & { method: 'delete', path: TPath }> {
    const fullConfig = { ...config, method: 'delete' as const, path }
    return { config: fullConfig, handler }
  }

  return { define, get, post, put, patch, del }
}


export type OpenApiRouteReturnT = ReturnType<typeof openApiRoute>
export type OpenApiRouteParamsT = Parameters<OpenApiRouteReturnT['define']>
export type OpenApiRouteSetupT = Omit<OpenApiRouteParamsT['0'], 'path' | 'method'>
