# back-main

Main backend service for the Tutoria platform, built with Bun and Hono using a framework-agnostic architecture with OpenAPI support.

## Overview

This service provides the core API endpoints for the Tutoria platform. It uses a ports and adapters (hexagonal) architecture that keeps business logic decoupled from the HTTP framework.

### Key Features

- **OpenAPI Documentation** - Auto-generated API docs with Swagger UI
- **Framework-Agnostic Routes** - Routes defined without framework dependencies
- **Type-Safe Validation** - Request/response validation using Zod schemas
- **Hot Reloading** - Fast development with Bun's hot reload

## Architecture

The project follows a clean architecture pattern:

```
src/
├── main.ts              # Application entry point
├── routes.ts            # Simple routes (basic HTTP adapter)
└── circuits/
    └── circuits.route.ts # OpenAPI routes with validation
```

### Ports & Adapters

- **Ports** (`@repo/infra-back`) - Framework-agnostic interfaces and factories
- **Adapters** - Hono-specific implementations that convert port definitions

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
