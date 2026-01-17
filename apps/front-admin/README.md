# Front Admin

Admin web app for Tutoria, built with Next.js and shared monorepo UI/domain
packages. It provides a dashboard-style interface (currently with a circuits
listing) and establishes the shared layout, theme, and navigation shell for
future admin features.


## Project Objective

Provide a maintainable admin frontend that reuses shared UI components and
domain types from the monorepo while keeping a fast developer experience with
Next.js App Router and Turbopack.

## Problem and Solution

**Problem:** The admin UI needs consistent design, shared domain types, and a
single place to evolve admin workflows (like managing circuits) without
duplicating UI logic across apps.

**Solution:** A dedicated Next.js app (`front-admin`) that consumes shared
packages (`@repo/ui`, `@repo/core`, `@repo/infra`) and centralizes layout,
theme, and navigation providers.

## Main Tech Stack

| Item | Notes |
| --- | --- |
| Next.js 16 | App Router, Turbopack |
| React 19 + TypeScript | Strict mode |
| Tailwind | Shared UI styles in `@repo/ui` |
| shadcn/ui | Configuration in `components.json` |
| Turborepo + Bun | Monorepo workspaces |
| Radix UI primitives | Transpiled packages |

## Folder and File Structure

| Path | Purpose |
| --- | --- |
| `src/app/` | App Router routes and layouts |
| `src/app/circuits/` | Circuits listing page and its `_ui` helpers |
| `src/shared/react/providers/` | App-level providers (theme + sidebar) |
| `public/` | Static assets and logos |
| `components.json` | shadcn/ui configuration |
| `next.config.ts` | Next.js configuration |
| `eslint.config.mts` | ESLint config from `@repo/eslint-config` |

## How to Run the Project

Prerequisites: Bun `1.3.2` (see root `package.json`).

From the monorepo root:

```
bun install
cd apps/front-admin
bun run dev
```

The app runs on `http://localhost:3001`.

## Other Scripts Available

From `apps/front-admin`:

| Script | Description |
| --- | --- |
| `bun run dev` | Start Next.js dev server (Turbopack, port 3001) |
| `bun run build` | Build the app |
| `bun run start` | Start the production server (requires build) |
| `bun run lint` | Run ESLint with zero warnings allowed |
| `bun run check-types` | TypeScript type check |


## Environment Variables

No app-specific environment variables are referenced in this project yet.
If you add client-side variables, use the `NEXT_PUBLIC_` prefix.

## Project Architecture

| Area | Details |
| --- | --- |
| App Router layout | `src/app/layout.tsx` applies shared UI styles and global providers |
| Providers | `src/shared/react/providers/appProviders.tsx` wraps the app with `AppThemeProvider` and `SidebarProvider`, reading `sidebar_state` from cookies to persist UI state |
| Shared packages | `@repo/ui` supplies layout, tables, and base components; `@repo/core` provides domain types (e.g., `CircuitT`); `@repo/infra` exposes shared middleware helpers (see `src/proxy.ts`) |

## Project Standards and Conventions

| Standard | Notes |
| --- | --- |
| TypeScript strict | Path aliases (`@/*`, `@repo/ui/*`) |
| ESLint | Configuration via `@repo/eslint-config/nextLint` |
| UI composition | Shared components from `@repo/ui/components` |
| shadcn/ui | Configuration stored in `components.json` |
| Styling | Shared CSS in `@repo/ui/globals.css` |

## How to Run the Tests

No automated tests are configured in this app yet.

## Examples of Using Main Features

Circuits page uses the shared `DataTable` with domain types:

```
import type { CircuitT } from '@repo/core/domain'
import type { CustomColumnDefT } from '@repo/ui/components'
import { DataTable } from '@repo/ui/components'

const columns: CustomColumnDefT<CircuitT, unknown>[] = [/* ... */]

<DataTable columns={columns} data={circuits} perPage={4} />
```

## How to Contribute

| Step | Action |
| --- | --- |
| 1 | Create a feature branch |
| 2 | Make changes inside `apps/front-admin` |
| 3 | Run `bun run lint` and `bun run check-types` |
| 4 | Open a PR with a clear summary and test notes |

## License

No license is defined in the repository. Add a `LICENSE` file at the repo root
if you need one.
