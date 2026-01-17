# @repo/infra-back

Backend infrastructure package implementing the **Ports and Adapters** (Hexagonal) architecture in **Functional Programming style**. Provides framework-agnostic HTTP server abstractions with full TypeScript type inference.

## Objective

Decouple application business logic from HTTP framework specifics (Hono), enabling:

- **Framework Independence**: Application code doesn't import Hono directly
- **Full Type Inference**: Request params, query, body, and responses are all typed
- **OpenAPI Documentation**: Auto-generated at `/doc` endpoint
- **Testability**: Easy to mock and test without framework dependencies

## Problem & Solution

| Problem | Solution |
|---------|----------|
| Tight coupling to HTTP framework | Ports define abstract interfaces, adapters implement them |
| Manual OpenAPI documentation | Zod schemas auto-generate OpenAPI specs |
| Untyped request/response handling | Full type inference from route definition to handler |
| Inconsistent error handling | Centralized error/404 handlers with JSON responses |

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                        │
│         (Your routes - framework agnostic)                  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      PORTS LAYER                            │
│    httpServerPorts/ - Abstract types and factories          │
│    • httpServer.port.ts      - Core HTTP types              │
│    • httpRoute.factory.ts    - Simple route factory         │
│    • openApi/*.port.ts       - OpenAPI types                │
│    • openApi/*.factory.ts    - OpenAPI route factory        │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    ADAPTERS LAYER                           │
│    httpServerHonoAdaps/ - Hono-specific implementations     │
│    • hono/httpServerHono.Adap.ts     - Basic HTTP server    │
│    • hono/openApi/openApiServerHono.adap.ts - OpenAPI server│
│    • pinoLogger/honoPinoLogger.ts    - Structured logging   │
└─────────────────────────────────────────────────────────────┘
```

## Tech Stack

- **[Bun]([https://bun.sh])** - Fast JS/TS run-time, package manager, bundler, and test runner 
- **[TypeScript](https://typescriptlang.org)** - Full type safety
- **[Hono](https://hono.dev)** - Fast web framework
- **[@hono/zod-openapi](https://hono.dev/examples/zod-openapi)** - OpenAPI integration with Zod validation
- **[@scalar/hono-api-reference](https://hono.dev/examples/scalar)** - OpenAPI documentation UI
- **[Zod](https://zod.dev/)** - Schema validation
- **[Pino / pino-pretty](https://github.com/pinojs/pino-pretty#readme)** - Structured logging

## Project Structure

```
packages/infra-back/
├── index.ts                    # Barrel exports (auto-generated)
├── package.json
├── tsconfig.json
├── eslint.config.mts
└── src/
    ├── portsAdapters/
    │   ├── httpServerPorts/              # Ports (abstractions)
    │   │   ├── httpServer.port.ts        # Core HTTP types
    │   │   ├── httpRoute.factory.ts      # Simple route factory
    │   │   └── openApi/
    │   │       ├── openApiRoute.port.ts      # OpenAPI types
    │   │       ├── openApiRoute.factory.ts   # OpenAPI route factory
    │   │       └── openApiRouteTypes.ts      # Helper types
    │   │
    │   └── httpServerHonoAdaps/          # Adapters (Hono implementation)
    │       ├── hono/
    │       │   ├── httpServerHono.Adap.ts        # Basic server adapter
    │       │   └── openApi/
    │       │       ├── openApiScalarDoc.ts       # /doc endpoint
    │       │       └── openApiServerHono.adap.ts # OpenAPI server adapter
    │       └── pinoLogger/
    │           └── honoPinoLogger.ts             # Pino logging middleware
    │
    └── utils/
        ├── honoUtils/
        │   ├── httpResponses/
        │   │   ├── defaultErrorHook.ts   # Validation error handler
        │   │   ├── notFound.ts           # 404 handler
        │   │   └── onError.ts            # Error handler
        │   └── schemas/
        │       ├── jsonContent.ts        # JSON response helper
        │       ├── jsonContentOneOf.ts   # OneOf response helper
        │       └── jsonContentRequired.ts
        └── http/
            ├── httpCodes.model.ts        # Status code constants
            ├── httpMethods.model.ts      # HTTP method types
            ├── httpMsgs.model.ts         # Status messages
            └── httpStatus.model.ts       # Status code types
```

## Installation

This is an internal monorepo package. Add it to your `package.json`:

```json
{
  "dependencies": {
    "@repo/infra-back": "workspace:*"
  }
}
```

## Usage

### Option 1: Simple HTTP Routes

For internal routes that don't need OpenAPI documentation:

```typescript
import { httpRoute, honoServer, type AppRouteT } from '@repo/infra-back/all'

const route = httpRoute()

const routes: AppRouteT[] = [
  route.get('/', ({ res }) => res.text('Hello!')),
  
  route.get('/users/:id', ({ req, res }) => {
    const userId = req.param('id')
    return res.json({ userId })
  }),
  
  route.post('/users', async ({ req, res }) => {
    const body = await req.json()
    return res.json({ created: body }, 201)
  }),
]

export default honoServer().makeHonoServer({
  routes,
  config: { port: 3000 },
})
```

### Option 2: OpenAPI Routes (Recommended)

For documented API routes with full type inference:

```typescript
import { z } from '@hono/zod-openapi'
import { openApiRoute, openApiServerHono, jsonContent } from '@repo/infra-back/all'

const route = openApiRoute()

// Define schemas
const userParams = z.object({
  id: z.string().openapi({ param: { name: 'id', in: 'path' } }),
})

const userResponse = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
})

// Define route with handler
const getUser = route.get('/users/{id}', {
  summary: 'Get user by ID',
  tags: ['Users'],
  request: { params: userParams },
  responses: {
    200: jsonContent(userResponse, 'User found'),
  },
}, (ctx, res) => {
  const { id } = ctx.valid.params  // Typed as { id: string }
  
  // res.json() requires { id: string, name: string, email: string }
  // TypeScript will error if you return the wrong shape!
  return res.json({ id, name: 'John', email: 'john@example.com' }, 200)
})

// Create server
export default openApiServerHono().makeServer({
  routes: [getUser],
  config: { port: 3000 },
})
```

## Type Inference

The OpenAPI route factory provides complete type inference:

| What | Typed From |
|------|------------|
| `ctx.valid.params` | `request.params` Zod schema |
| `ctx.valid.query` | `request.query` Zod schema |
| `ctx.valid.headers` | `request.headers` Zod schema |
| `ctx.valid.body` | `request.body.content` Zod schema |
| `res.json(data, status)` | `responses[status].content['application/json'].schema` |

### Type Safety Example

```typescript
const responseSchema = z.object({
  id: z.string(),
  name: z.string(),
})

const myRoute = route.get('/example', {
  responses: {
    200: jsonContent(responseSchema, 'Success'),
  },
}, (ctx, res) => {
  // ✅ Correct - matches schema
  return res.json({ id: '1', name: 'Test' }, 200)
  
  // ❌ TypeScript Error - 'age' does not exist in type
  // return res.json({ age: 30 }, 200)
})
```

## API Reference

### Ports (Framework-Agnostic)

#### `httpRoute()`

Factory for creating simple route definitions.

```typescript
const route = httpRoute()
route.get(path, handler)    // GET route
route.post(path, handler)   // POST route
route.put(path, handler)    // PUT route
route.patch(path, handler)  // PATCH route
route.del(path, handler)    // DELETE route
```

#### `openApiRoute()`

Factory for creating OpenAPI route definitions with full type inference.

```typescript
const route = openApiRoute()
route.get(path, config, handler)
route.post(path, config, handler)
route.put(path, config, handler)
route.patch(path, config, handler)
route.del(path, config, handler)
route.define(fullConfig, handler)  // For custom methods
```

### Adapters (Hono-Specific)

#### `honoServer()`

Creates a basic HTTP server using Hono.

```typescript
honoServer().makeHonoServer({
  routes: AppRouteT[],
  config: {
    port: number,
    useErrorResAsJson?: boolean,    // Default: true
    useNotFoundResAsJson?: boolean, // Default: true
    useLogger?: boolean,            // Default: true
  },
})
```

#### `openApiServerHono()`

Creates an OpenAPI-documented server using Hono.

```typescript
openApiServerHono().makeServer({
  routes: OpenApiRouteDefinitionT[],
  config: {
    port: number,
    useErrorResAsJson?: boolean,
    useNotFoundResAsJson?: boolean,
    useLogger?: boolean,
  },
})
```

**Returns:**
- `port` - Server port number
- `fetch` - Fetch handler for Bun/Deno
- `app` - Raw Hono app instance (for testing)

### Types

#### Core HTTP Types

```typescript
type AppRequestT = {
  raw: Request
  param: (key: string) => string | undefined
  params: () => Record<string, string>
  query: (key: string) => string | undefined
  queryAll: () => Record<string, string>
  header: (key: string) => string | undefined
  json: <T>() => Promise<T>
  text: () => Promise<string>
}

type AppResponseT = {
  json: <T>(data: T, status?: HttpContentfulStatusCodeT) => Response
  text: (data: string, status?: HttpContentfulStatusCodeT) => Response
  html: (data: string, status?: HttpContentfulStatusCodeT) => Response
  redirect: (url: string, status?: RedirectStatusCodeT) => Response
  header: (key: string, value: string) => AppResponseT
}

type AppContextT = {
  req: AppRequestT
  res: AppResponseT
}
```

#### OpenAPI Types

```typescript
type OpenApiContextT<TConfig> = {
  valid: {
    params: InferredFromSchema
    query: InferredFromSchema
    headers: InferredFromSchema
    body: InferredFromSchema
  }
  rawRequest: Request
}

type OpenApiResponseBuilderT<TConfig> = {
  json: (data: TJsonResponse, status: TStatus) => Response
  text: (data: string, status?: TStatus) => Response
}
```

## Scripts

```bash
bun run lint        # Run ESLint
bun run check-types # TypeScript type checking
bun run exports     # Regenerate barrel exports with barrelsby
```

## Environment Variables

This package does not require environment variables. Server configuration (port, logging, etc.) is passed programmatically via the config object.

## Standards & Conventions

- **Ports and Adapters Pattern**: All HTTP abstractions are defined as ports, with Hono-specific implementations as adapters
- **Functional Programming**: All code is made with a functional programming style.
- **Type Suffix Convention**: Types use `T` suffix (e.g., `AppRequestT`, `OpenApiContextT`)
- **Factory Functions**: Use factory pattern for creating routes and servers
- **Barrel Exports**: All public APIs exported via `@repo/infra-back/all`
- **Zod Schemas**: Use Zod for all request/response validation

## Dependencies

### Runtime
- `hono` - Fast web framework
- `@hono/zod-openapi` - OpenAPI integration with Zod validation
- `@scalar/hono-api-reference` - OpenAPI documentation UI
- `@scalar/openapi-to-markdown` - OpenAPI to Markdown conversion
- `zod` - Schema validation
- `pino` / `pino-pretty` - Structured logging
- `ajv` - JSON Schema validation

### Development
- `@repo/core` - Core domain types
- `@repo/eslint-config` - Shared ESLint configuration
- `@repo/typescript-config` - Shared TypeScript configuration
- `barrelsby` - Auto-generate barrel exports

## License

Private - Internal monorepo package
