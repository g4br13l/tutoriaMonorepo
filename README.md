# Tutoria Monorepo

A monorepo containing multiple applications and shared packages for the Tutoria educational platform. This monorepo uses Turborepo for build orchestration and Bun as the package manager and runtime.

## ⌨️ Tech Stack

- **Package Manager & Runtime**: Bun 1.3.2
- **Build System**: Turborepo 2.6.3
- **Backend Framework**: Hono (for back-ai)
- **Frontend Framework**: Next.js 16 with React 19.2
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Linting**: ESLint with antfu/eslint-config (custom config)
- **Validation**: Zod 4

## 📁 Monorepo Structure

```
tutoriaMonorepo/
├── apps/                   # Applications
│   ├── back-ai/            # AI-powered backend service
│   ├── back-tutoria/       # Main backend service (planned)
│   ├── front-admin/        # Admin frontend (Next.js)
│   ├── front-student/      # Student frontend (planned)
│   └── docs/               # Documentation
├── packages/               # Shared packages
│   ├── eslint-config/      # Shared ESLint configuration
│   ├── typescript-config/  # Shared TypeScript configurations
│   └── ui/                 # Shared UI components library
└── turbo.json              # Turborepo configuration
```

## 🚀 Applications

### `back-ai`
AI-powered backend service for document processing and question generation.

- **Port**: 3000
- **Framework**: Hono with Bun runtime
- **Features**:
  - Document management (PDF, DOCX, JSON, HTML)
  - AI-powered question generation from documents
  - OpenAPI documentation support
  - Modular architecture with ports & adapters pattern
- **Key Modules**:
  - Document module (core entity, use cases, routes)
  - Questions module (core entity, use cases)
  - Shared infrastructure (HTTP, validation, logging)

**Run**: `cd apps/back-ai && bun run dev`

### `front-admin`
Admin frontend application.

- **Framework**: Next.js 15 with Turbopack
- **Styling**: Tailwind CSS 4
- **Linting**: Eslint
- **Features**: Admin interface for managing the Tutoria platform

**Run**: `cd apps/front-admin && bun run dev` (default port: 3001)

### `back-tutoria` (Planned)
Main backend service for the Tutoria platform.

### `front-student` (Planned)
Student-facing frontend application.

## 📦 Shared Packages

### `@repo/eslint-config`
Shared ESLint configuration for the monorepo.

- Exports: `nodeLint`, `reactLint`
- Based on `@antfu/eslint-config`
- Includes React hooks, Turbo, and custom plugins

### `@repo/typescript-config`
Shared TypeScript configuration presets.

- `base.json`: Base TypeScript configuration
- `nextjs.json`: Next.js specific configuration
- `react-library.json`: React library configuration

### `@repo/ui`
Shared React UI components library.

- Reusable components: `Button`, `Card`, `Code`
- Used across frontend applications
- React 19 compatible

## 🛠️ Getting Started

### Prerequisites

- **Bun 1.3.2** (exact version required)
  - Install: `curl -fsSL https://bun.sh/install | bash`
  - Or follow instructions at [bun.sh](https://bun.sh)

### Installation

```sh
bun install
```

### Development

Run all applications in development mode:

```sh
bun run dev
```

Run a specific application:

```sh
cd apps/back-ai && bun run dev
# or
cd apps/front-admin && bun run dev
```

### Build

Build all applications:

```sh
bun run build
```

### Linting

Lint all projects:

```sh
bun run lint
```

### Type Checking

Check types across all projects:

```sh
bun run check-types
```

### Formatting

Format all code:

```sh
bun run format
```

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `bun run dev` | Start all applications in development mode |
| `bun run build` | Build all applications |
| `bun run lint` | Lint all projects |
| `bun run check-types` | Type check all projects |
| `bun run format` | Format all code |

## 🏛️ Architecture

### Backend Architecture (`back-ai`)

The backend follows a **ports & adapters (hexagonal) architecture**:

- **Core**: Domain entities, use cases, and ports (interfaces)
- **Implementation**: Adapters for routes (Hono), persistence, and external services
- **Shared**: Infrastructure code (HTTP, validation, logging, immutability)

**Module Structure**:
```
modules/
├── document/
│   ├── core/              # Domain logic
│   │   ├── document.entity.ts
│   │   ├── document.ports.ts
│   │   └── document.uc.ts
│   └── implementation/   # Adapters
│       └── route/
│           └── hono/
└── questions/
    └── core/
```

## 🔧 Development Guidelines

1. **Workspace Dependencies**: Use `workspace:*` for internal package references
2. **Type Safety**: All projects use TypeScript with strict configurations
3. **Code Quality**: ESLint and Biome are configured for consistent code style
4. **Turborepo**: Builds are cached and optimized via Turborepo
5. **Bun**: All scripts use Bun runtime for fast execution
6. **Sync Dependencies**: Use the command `bunx syncpack list-mismatches` to see dependencies 
miss matches and the command `bunx syncpack list-mismatches` to fix it.

## 📄 License

Private repository.

## 🔗 Useful Links

- [Bun Documentation](https://bun.sh/docs)
- [Turborepo Documentation](https://turbo.build/repo/docs)
- [Hono Documentation](https://hono.dev)
- [Next.js Documentation](https://nextjs.org/docs)
