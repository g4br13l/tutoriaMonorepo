# back-main

Main backend service for the Tutoria platform, built with TypeScript and Bun. Following Clean Architecture and Ports and Adapters architecture. Using Hono, Drizzle and OpenApi through `@repo/infra-back`.


## Overview

This service provides the core API endpoints for the Tutoria platform. It uses a ports and adapters (hexagonal) architecture that keeps business logic decoupled from the HTTP framework.


### Backend Tech Stack

- **Language**: TypeScript `^5.9`
- **Runtime / Package Manager**: Bun `1.3.2`
- **Web framework**: Hono `4.x` (ONLY allowed inside `packages/infra-back`)
- **ORM**: drizzle-orm `^0.45.1` (ONLY allowed inside `packages/infra-back`)
- **Schema validation**: Zod `4.x`
- **OpenAPI Documentation**:
  - @hono/zod-openapi `^1.2.0`
  - @scalar/hono-api-reference `0.9.33`
- **Structured logs**: (these dependencies are ONLY allowed inside `packages/infra-back`)
  - Pino `^10.1.1`, 
  - hono-pino `^0.10.3`, 
  - pino-pretty `^13.1.3`
- **Linting**: ESLint `9.x` (ONLY allowed inside `@repo/eslint-config`)


### Key Features

- **OpenAPI Documentation** - Auto-generated API docs with SCalar through `@repo/infra-back`
- **Framework-Agnostic Routes** - Routes defined without framework dependencies
- **Type-Safe Validation** - Request/response validation using Zod schemas
- **Hot Reloading** - Fast development with Bun's hot reload


## Folders and File Structure

```
tutoriaMonorepo/
├── apps/
│   ├── back-ai/            # AI-focused backend application layer
│   ├── back-main/          # Core backend application layer
│   └── front-admin/        # Back-office Admin frontend
├── env/                    # Root environment schema + .env
├── packages/
│   ├── core/               # Domain entities, domain rules, pure types
│   ├── eslint-config/      # Shared ESLint configs + custom rules
│   ├── infra/              # Shared infra helpers (frontend/back)
│   ├── infra-back/         # Hono + Drizzle ports & adapters (dirty layer)
│   ├── typescript-config/  # Shared TS config presets
│   └── ui/                 # Shared UI component library
└── turbo.json              # Turborepo pipeline
```


## Architecture

The project follows a clean architecture pattern:


```
┌─────────────────────────────────────────────────────────────┐
│                    INFRASTRUCTURE LAYER                     │
│          (packages/infra-back, packages/infra)              │
│                                                             │
│   - Hono routes                                             │
│   - Drizzle repositories                                    │
│   - HTTP / DB adapters                                      │
│   - OpenAPI / Logging                                       │
│                                                             │
│   Define ports and Implements adapters                      │
│   to be used in Application Layer                           │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ implements
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                     APPLICATION LAYER                       │
│                  (apps/back-*)                              │
│                                                             │
│   - Use cases                                               │
│   - Application orchestration                               │
│   - Use http-router ports and ORM ports (Hono and Drizzle)  │
│   - Only the `main.ts` file is allowed                      │
│     to import infra adapters directly to start the app      │
│   - This project can import other libraries directly        │
│                                                             │
│   NO http-frameworks or ORM direct imports                  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ depends on
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                        DOMAIN LAYER                         │
│                    (packages/core)                          │
│                                                             │
│   - Entities                                                │
│   - Domain rules                                            │
│                                                             │
│   100% framework-agnostic                                   │
└─────────────────────────────────────────────────────────────┘
```

## Backend Engineering Principles

- This monorepo follows **Clean Architecture and Hexagonal principles**
- Dependency direction is strictly enforced
- The Domain layer MUST be fully framework-agnostic
- The application layer MUST be HTTP-framework-agnostic and ORM-agnostic, with the ONLY exception of the `main.ts` file.
- No business logic inside route handlers or controllers
- Side effects must be isolated in infrastructure adapters
- Prefer functional programming patterns
- Avoid classes unless they provide clear value
- Prefer pure functions, explicit inputs/outputs, and immutability
- No hidden globals or implicit dependencies


### Backend Apps (`/apps/back-*`)

- MUST NOT import or depend on:
  - `hono`
  - `drizzle-orm`
  - any HTTP framework
  - any ORM or database client
- MUST interact ONLY through pure TypeScript ports with HTTP frameworks and ORM libraries
- MUST remain framework-agnostic regarding HTTP frameworks and ORM or database client
- Acts only as:
  - application orchestration
  - use case coordination
  - composition of domain logic


### Ports & Adapters

- **Ports** (`@repo/infra-back`) - Framework-agnostic interfaces and factories
- **Adapters** - Hono-specific implementations that convert port definitions
- Ports are pure TypeScript types
- Ports represent business capabilities, not technical operations
- Ports must be framework-agnostic
- Adapters exist only to satisfy ports

Routes are defined using the `openApiRoute()` factory, which creates framework-agnostic definitions. 
The `openApiServerHono()` adapter then converts these to Hono-specific routes.
See `draws/projArchitecture.mmd` for a detailed class diagram.


## Getting Started


### Prerequisites

- [Bun](https://bun.sh/) runtime installed
- Monorepo dependencies installed from root


### Installation

From the monorepo root:

```sh
bun install
```


### Environment Variables

Create `env/.env` with:

```env
SERVER_PORT=3100  # Default port
```


### Running the Server

```sh
bun run dev
```

The server starts at `http://localhost:3100` (or your configured port).


### API Documentation

Once running, access the OpenAPI documentation at:

- **Swagger UI**: `http://localhost:3100/doc`


## Scripts

| Script | Description |
|--------|-------------|
| `bun run dev` | Start development server with hot reload |
| `bun run lint` | Run ESLint with zero warnings tolerance |
| `bun run check-types` | TypeScript type checking |


## Dependencies

### Internal Packages

- `@repo/core` - Shared domain entities and types
- `@repo/infra-back` - Backend infrastructure (HTTP adapters, OpenAPI utilities)
- `@repo/eslint-config` - Shared ESLint configuration
- `@repo/typescript-config` - Shared TypeScript configuration


## Creating Routes

### OpenAPI Routes (Recommended)

```typescript
import { z } from '@hono/zod-openapi'
import { openApiRoute } from '@repo/infra-back/all'

const route = openApiRoute()

const responseSchema = z.object({
  id: z.string(),
  name: z.string(),
})

export const myRoute = route.get('/resource/{id}', {
  summary: 'Get resource by ID',
  request: {
    params: z.object({
      id: z.string().openapi({ param: { name: 'id', in: 'path' } }),
    }),
  },
  responses: {
    200: {
      description: 'Success',
      content: { 'application/json': { schema: responseSchema } },
    },
  },
}, (ctx, res) => {
  const { id } = ctx.valid.params
  return res.json({ id, name: 'Example' }, 200)
})
```


### Simple Routes

For internal routes without OpenAPI documentation:

```typescript
import { httpRoute } from '@repo/infra-back/all'

const route = httpRoute()

export const simpleRoutes = [
  route.get('/', ({ res }) => res.text('Hello!')),
  route.get('/users/:id', ({ req, res }) => {
    return res.json({ userId: req.param('id') })
  }),
]
```
