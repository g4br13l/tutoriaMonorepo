# Tutoria Ed-Tech

We are an AI-first EdTech startup that believes prosperity comes from competence and merit, building a unique immersive exam-preparation platform that is innovative, engaging, intelligent, and radically simple. Our solution guides each learner through structured study paths, adaptive schedules, and intensive practical training with questions, mock exams, and AI-generated exercises — always focusing on what truly matters to pass.

By combining immersion, personalization, and data-driven intelligence, we turn studying into a consistent, motivating, and highly efficient daily habit. Our AI organizes content, optimizes revision, tracks real progress, and estimates each student’s probability of approval based on actual performance compared to successful candidates.

# Tutoria Monorepo

Monorepo for the Tutoria platform, containing backend services, an admin
frontend, and shared packages. Built with Bun and Turborepo to keep the
developer experience fast and consistent.

## Project Objective

Keep domain logic, UI, and infrastructure centralized so multiple Tutoria apps
can evolve together with minimal duplication.

## Problem and Solution

**Problem:** Multiple apps (API + admin UI) need consistent domain types, shared
infrastructure, and aligned tooling. Without a shared workspace, code drifts and
product changes take longer to ship.

**Solution:** A Bun + Turborepo monorepo with shared packages (`@repo/core`,
`@repo/infra`, `@repo/infra-back`, `@repo/ui`) and standardized lint/type-check
rules (`@repo/eslint-config`, `@repo/typescript-config`).

## Main Tech Stack

- **Runtime / Package Manager**: Bun `1.3.2`
- **Monorepo Orchestration**: Turborepo `^2.7.2`
- **Language**: TypeScript `^5.9`
- **Backend**: Hono `4.x` + Zod `4.x`
- **Frontend**: Next.js `16.x` + React `19.x`
- **Styling**: Tailwind CSS `4.x`
- **Linting**: ESLint `9.x` with `@repo/eslint-config`

## Folders and File Structure

```
tutoriaMonorepo/
├── apps/
│   ├── back-ai/            # AI-focused backend service
│   ├── back-main/          # Core backend API
│   └── front-admin/        # Admin frontend (Next.js)
├── env/                    # Root environment schema + .env
├── packages/
│   ├── core/               # Domain entities & types
│   ├── eslint-config/      # Shared ESLint configs + custom rules
│   ├── infra/              # Shared infra helpers (frontend/back)
│   ├── infra-back/         # HTTP ports/adapters + OpenAPI utilities
│   ├── typescript-config/  # Shared TS config presets
│   └── ui/                 # Shared UI component library
└── turbo.json              # Turborepo pipeline
```

## Applications

### `back-ai`

AI-focused backend service with document and question modules.

- **Port**: `3200`
- **Framework**: Hono + Bun
- **Run**: `cd apps/back-ai && bun run dev`

### `back-main`

Main backend API with ports-and-adapters architecture and OpenAPI support.

- **Port**: `3100` (default)
- **Docs**: `http://localhost:3100/doc`
- **Run**: `bun run dev:back-main` or `cd apps/back-main && bun run dev`

### `front-admin`

Admin web app for Tutoria using the shared UI package.

- **Port**: `3001`
- **Run**: `cd apps/front-admin && bun run dev`

## Shared Packages

- **`@repo/core`**: Domain entities, types, and shared contracts.
- **`@repo/infra`**: Cross-app utilities and shared infrastructure helpers.
- **`@repo/infra-back`**: HTTP ports/adapters with OpenAPI + Zod integration.
- **`@repo/ui`**: Shared React component library and global styles.
- **`@repo/eslint-config`**: Shared lint rules + custom conventions.
- **`@repo/typescript-config`**: Shared `tsconfig` presets.


## Architecture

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



## How to Run the Project

### Prerequisites

- **Bun `1.3.2`** (exact version)
  - Install: `https://bun.sh/docs/installation`

### Install Dependencies

```sh
bun install
```

### Development

Run all `dev` tasks via Turborepo:

```sh
bun run dev
```

Run a single app:

```sh
cd apps/back-ai && bun run dev
cd apps/back-main && bun run dev
cd apps/front-admin && bun run dev
```

### Build

```sh
bun run build
```

### Lint

```sh
bun run lint
```

### Type Check

```sh
bun run check-types
```

### Format

```sh
bun run format
```

## Other Scripts Available to Run

Root scripts (from `package.json`):

| Script | Description |
| --- | --- |
| `bun run dev` | Run all `dev` tasks via Turborepo |
| `bun run build` | Build all apps/packages |
| `bun run lint` | Lint all apps/packages |
| `bun run check-types` | Type-check all apps/packages |
| `bun run format` | Format all apps/packages |
| `bun run syncpack-list` | List dependency mismatches |
| `bun run syncpack-fix` | Fix dependency mismatches |
| `bun run dev:back-main` | Start `back-main` with env files |

App-level scripts (typical):

- **`back-ai`**: `dev`, `build`, `lint`, `check-types`
- **`back-main`**: `dev`, `lint`, `check-types`
- **`front-admin`**: `dev`, `build`, `start`, `lint`, `check-types`
- **`@repo/ui`**: `lint`, `check-types`, `generate:component`

## Project Environment Variables

These are declared in `env/rootEnv.ts` and `apps/back-main/env/backMainEnv.ts`.

Notes:
- Defaults are applied if variables are missing.
- `bun run dev:back-main` loads both env files.

## Project Architecture

- **Monorepo layout** separates app code (`apps/`) and shared libraries
  (`packages/`).
- **Backends (`back-main`, `back-ai`)** follow ports-and-adapters conventions.
  `@repo/infra-back` provides HTTP abstractions and OpenAPI helpers.
- **Frontend (`front-admin`)** consumes shared domain types (`@repo/core`) and
  UI components (`@repo/ui`) with shared providers.

Architecture diagrams live in `apps/back-main/draws/`.

## Project Standards and Conventions

- **TypeScript strict mode** via `@repo/typescript-config`.
- **ESLint rules** via `@repo/eslint-config`.
- **Type naming**: type aliases end with `T` and type parameters start with `T`.
- **Formatting**: 2-space indentation, single quotes, no semicolons.
- **Shared code first**: prefer `@repo/*` packages over local duplication.

## How to Run the Tests

No automated test suite is configured yet. Use `bun run lint` and
`bun run check-types` to validate changes.

## Examples of How to Use the Main Features

**OpenAPI route with `@repo/infra-back`:**

```ts
import { z } from '@hono/zod-openapi'
import { openApiRoute, jsonContent } from '@repo/infra-back/all'

const route = openApiRoute()
const responseSchema = z.object({ id: z.string() })

export const getResource = route.get('/resource/{id}', {
  request: { params: z.object({ id: z.string().openapi({ param: { name: 'id', in: 'path' } }) }) },
  responses: { 200: jsonContent(responseSchema, 'Success') },
}, (ctx, res) => res.json({ id: ctx.valid.params.id }, 200))
```

**Data table with shared UI + domain types:**

```tsx
import type { CircuitT } from '@repo/core/domain'
import type { CustomColumnDefT } from '@repo/ui/components'
import { DataTable } from '@repo/ui/components'

const columns: CustomColumnDefT<CircuitT, unknown>[] = [/* ... */]
;<DataTable columns={columns} data={circuits} perPage={4} />
```

## How to Contribute

1. Create a feature branch.
2. Make changes inside the relevant `apps/` or `packages/` folder.
3. Run `bun run lint` and `bun run check-types`.
4. Open a PR with a clear summary and test notes.

## Project License

Private repository. No `LICENSE` file is defined.
