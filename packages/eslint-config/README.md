# `@repo/eslint-config`

Shared ESLint configurations and custom rules for the Tutoria monorepo.

## Project name

`@repo/eslint-config`

## Project objective

Provide a consistent, opinionated linting baseline across all apps and packages.

## Problem and solution

Maintaining consistent linting across multiple projects is repetitive and error-prone.
This package centralizes ESLint configuration and shared conventions so consumers can
opt in with a small, predictable setup.

## Main tech stack

- ESLint 9 (flat config)
- `@antfu/eslint-config` (base preset)
- `typescript-eslint`
- React/Next.js plugins and `eslint-plugin-jsx-a11y`
- Bun (`bun`/`bunx`) for local scripts

## Folder and file structure

```
packages/eslint-config/
├─ eslint.config.mts            # Package's own ESLint config
├─ customPlugins/               # Internal custom rules
│  ├─ index.ts
│  └─ typeAndInterfaceSuffix.ts
├─ src/
│  ├─ baseLint.mts              # Base config + shared rules
│  ├─ reactLint.mts             # React-specific config
│  ├─ nextLint.mts              # Next.js config + a11y rules
│  ├─ bunLint.mts               # Bun-optimized config
│  └─ old/                      # Deprecated configs (not exported)
└─ tsconfig.json
```

## How to run the project

From the repo root:

```bash
bun install
```

Then, in this package:

```bash
cd packages/eslint-config
bun run lint
bun run check-types
```

## Other scripts available to run

- `lint`: Runs ESLint with zero warnings allowed.
- `check-types`: Type-checks this package (no emit).

## Project environment variables

None required.

## Project architecture

This package exports focused configs as entry points:

- `./reactLint`: React preset based on `baseLint`.
- `./nextLint`: Next.js preset with Next.js + `jsx-a11y` rules.
- `./bunLint`: Bun-friendly config using `eslint/config` and `@stylistic`.

`baseLint.mts` defines shared stylistic and TypeScript rules, while
`customPlugins/` contains internal rules such as a suffix auto-corrector
for type/interface names. The package’s own `eslint.config.mts` reuses
`baseLint` to lint this package.

## Project standards and conventions

Key enforced conventions include:

- 2-space indentation, single quotes, no semicolons.
- Max line length 100 (strings/comments excluded).
- `typescript-eslint/no-explicit-any` is an error.
- Use `type` instead of `interface` by default.
- Type aliases must end with `T`; type parameters must start with `T`.
- Unused imports/vars are disallowed (`unused-imports`).

## How to run the tests

No automated tests in this package.

## Examples of how to use the main features

Use the React config:

```ts
import { reactLintConf } from '@repo/eslint-config/reactLint'



export default reactLintConf
```

Use the Next.js config:

```ts
import { nextLintConfig } from '@repo/eslint-config/nextLint'



export default nextLintConfig
```

Use the Bun config:

```ts
import { bunEslintConf } from '@repo/eslint-config/bunLint'



export default bunEslintConf
```

## How to contribute

1. Update rules or configs in `src/` or `customPlugins/`.
2. Keep changes small and document behavior changes in this README.
3. Run `bun run lint` and `bun run check-types` before opening a PR.

## Project license

Private repository (internal use only).
