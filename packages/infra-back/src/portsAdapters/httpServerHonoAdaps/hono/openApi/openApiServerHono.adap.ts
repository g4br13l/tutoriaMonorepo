/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-empty-object-type */

import { createRoute, OpenAPIHono } from '@hono/zod-openapi'
import type { Context, Env } from 'hono'

import { openApiScalarDoc } from './openApiScalarDoc'
import { type HonoPinoBindingsT, honoPinoLogger } from '../../pinoLogger/honoPinoLogger'
import notFound from '../../../../utils/honoUtils/httpResponses/notFound'
import { defaultErrorHook } from '../../../../utils/honoUtils/httpResponses/defaultErrorHook'
import { onError } from '../../../../utils/honoUtils/httpResponses/onError'
import type { AppServerConfigT } from '../../../httpServerPorts/httpServer.port'
import type { OpenApiRouteConfigT, OpenApiContextT, OpenApiResponseBuilderT, OpenApiRouteDefinitionT } from '../../../httpServerPorts/openApi/openApiRoute.port'
import type { ExtractResponsesStatusCodesT, ExtractJsonResponseForStatusT } from '../../../httpServerPorts/openApi/openApiRouteTypes'



export type OpenApiHonoAppT<TEnv extends Env = Env> = OpenAPIHono<TEnv, {}, '/'>
export type OpenApiHonoAppWithLoggerT = OpenApiHonoAppT<HonoPinoBindingsT>



export function openApiServerHono() {

  /**
   * Converts Hono context to framework-agnostic OpenAPI context.
   * Maps Hono's validated data to the port's context shape.
   */
  function createOpenApiContext<TConfig extends OpenApiRouteConfigT>(
    c: Context,
  ): OpenApiContextT<TConfig> {
    return {
      valid: {
        params: c.req.valid('param' as never) ?? {},
        query: c.req.valid('query' as never) ?? {},
        headers: c.req.valid('header' as never) ?? {},
        body: c.req.valid('json' as never) ?? undefined,
      } as OpenApiContextT<TConfig>['valid'],
      rawRequest: c.req.raw,
    }
  }

  /**
   * Creates a framework-agnostic response builder from Hono context.
   * The generic type is used at the Port level for type checking,
   * but at runtime we just pass through to Hono.
   */
  function createResponseBuilder<
    TConfig extends OpenApiRouteConfigT,
    TStatus extends ExtractResponsesStatusCodesT<TConfig>,
  >(c: Context): OpenApiResponseBuilderT<TConfig> {
    return {
      json: (
        data: ExtractJsonResponseForStatusT<TConfig, TStatus>,
        status: TStatus,
      ) => c.json(data, status as any),
      text: (
        data: string,
        status?: ExtractResponsesStatusCodesT<TConfig>,
      ) => c.text(data, status as any),
    }
  }

  /**
   * Registers a framework-agnostic route definition on a Hono router.
   * Converts the port's handler signature to Hono's expected format.
   */
  function registerRoute(
    router: OpenApiHonoAppWithLoggerT,
    definition: OpenApiRouteDefinitionT<any, any>,
  ) {

    const honoRoute = createRoute(definition.config)

    router.openapi(honoRoute, async (c: any) => {
      const ctx = createOpenApiContext(c)
      const res = createResponseBuilder(c)
      return (await definition.handler(ctx, res)) as Response
    })
  }


  /**
   * Creates a new OpenAPIHono router instance.
   * Use this to group related routes together.
   */
  function makeRouter() {
    return new OpenAPIHono<HonoPinoBindingsT>({
      strict: false,
      defaultHook: defaultErrorHook,
    })
  }


  /** Server configuration with framework-agnostic route definitions */
  type OpenApiServerPropsT = {
    routes: OpenApiRouteDefinitionT<any, any>[]
    config: AppServerConfigT
  }


  /**
   * Creates a fully configured OpenAPI server.
   * Converts all framework-agnostic route definitions to Hono routes.
   * Includes OpenAPI documentation, logging, and error handling.
   */
  function makeServer({
    routes,
    config: {
      port = 3000,
      useErrorResAsJson = true,
      useNotFoundResAsJson = true,
      useLogger = true,
    },
  }: OpenApiServerPropsT) {

    const app = makeRouter()

    openApiScalarDoc().make(app)

    if (useLogger) honoPinoLogger().make(app)

    routes?.forEach((definition) => {
      registerRoute(app, definition)
    })

    if (useNotFoundResAsJson) app.notFound(notFound)
    if (useErrorResAsJson) app.onError(onError)

    return {
      port: port ?? 3000,
      fetch: app.fetch,
      app,
    }
  }


  return { makeRouter, makeServer, registerRoute }
}

export type OpenApiServerHonoReturnT = ReturnType<typeof openApiServerHono>
export type MakeHonoServerReturnT = ReturnType<OpenApiServerHonoReturnT['makeServer']>
