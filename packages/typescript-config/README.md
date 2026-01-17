# @repo/typescript-config

Shared TypeScript configurations for the tutoriaMonorepo monorepo.

## Objective

This package provides centralized, reusable TypeScript configurations to ensure consistent type-checking settings across all apps and packages in the monorepo.

## Problem & Solution

**Problem:** Maintaining consistent TypeScript configurations across multiple projects in a monorepo is error-prone and leads to configuration drift.

**Solution:** A single source of truth for TypeScript settings that can be extended by any project, ensuring consistency and reducing duplication.

## Available Configurations

| Configuration | File | Use Case |
|---------------|------|----------|
| **Base** | `src/base.json` | Foundation config with strict type-checking |
| **Bun + Hono** | `src/bunHono.json` | Backend apps using Bun runtime and Hono.js framework |
| **Next.js** | `src/nextjs.json` | Next.js applications (extends base) |
| **React Library** | `react-library.json` | React component libraries (extends base) |

## Usage

### Installation

This package is internal to the monorepo. Reference it in your project's `tsconfig.json`:

### Extending a Configuration

**For Bun + Hono backend:**

```json
{
  "extends": "@repo/typescript-config/bunHono",
  "compilerOptions": {
    "baseUrl": "."
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

**For Next.js apps:**

```json
{
  "extends": "@repo/typescript-config/src/nextjs.json",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

**For React libraries:**

```json
{
  "extends": "@repo/typescript-config/react-library.json",
  "compilerOptions": {
    "baseUrl": "."
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

## Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `lint` | `bunx eslint . --max-warnings 0` | Run ESLint with zero warnings tolerance |
| `check-types` | `bunx tsc --noEmit` | Type-check without emitting files |

## Project Structure

```
packages/typescript-config/
├── package.json          # Package configuration and exports
├── react-library.json    # React library config (extends base)
├── README.md             # This file
└── src/
    ├── base.json         # Base strict TypeScript config
    ├── bunHono.json      # Bun + Hono.js optimized config
    └── nextjs.json       # Next.js config (extends base)
```

## Tech Stack

- **TypeScript** ^5.9.3
- **Bun** 1.3.2 (package manager and runtime)
- **ESLint** ^9.39

## Standards & Conventions

1. **Strict Mode Always:** All configurations enable strict type-checking
2. **ESM First:** All configs use ES modules with `verbatimModuleSyntax`
3. **No Implicit Any:** Strict null checks and no implicit any
4. **Consistent Casing:** `forceConsistentCasingInFileNames` enabled
5. **Skip Lib Check:** Enabled for faster compilation

## Contributing

When adding a new configuration:

1. Create the JSON file in `src/` directory
2. Extend from `base.json` when possible
3. Add the export to `package.json` exports field
4. Document the configuration in this README
5. Run `bun run check-types` to verify the configuration

## License

Private - Internal to tutoriaMonorepo
