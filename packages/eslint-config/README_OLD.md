# `@repo/eslint-config`

Shared ESLint configs for the monorepo (Base, React, Next.js, Bun).

## Project objective

Provide a consistent, opinionated linting baseline across apps and packages.

## Problem & solution

Keeping lint rules aligned across multiple projects is tedious and error-prone.
This package centralizes ESLint configs and shared rules (including custom
conventions) so each app can opt in with a small, predictable setup.

## Main tech stack

- ESLint 9
- `@antfu/eslint-config` as the base preset
- TypeScript ESLint (`typescript-eslint`)
- React/Next.js plugins and `eslint-plugin-jsx-a11y`
- Bun tooling (`bunx`) for running scripts

## Folder structure

```
packages/eslint-config/
├─ eslint.config.mts            # Package's own ESLint config
├─ customPlugins/               # Internal custom rules
├─ src/
│  ├─ baseLint.mts               # Base config + shared rules
│  ├─ reactLint.mts              # React-specific config
│  ├─ nextLint.mts               # Next.js config + a11y overrides
│  ├─ bunLint.mts                # Bun-optimized ESLint config
│  └─ old/                       # Deprecated configs (not exported)
└─ tsconfig.json
```

## How to run (package)

From the repo root:

```bash
bun install
```

Then, in this package:

```bash
bun run lint
bun run check-types
```

## Other scripts

- `lint`: Runs ESLint with zero warnings allowed.
- `check-types`: Type-checks the package (no emit).

## Environment variables

None required.

## Project architecture

The package exports focused configs as entry points:

- `./reactLint`: React preset based on `baseLint`.
- `./nextLint`: Next.js preset with `next` and `jsx-a11y` rules.
- `./bunLint`: Bun-friendly config using `eslint/config` and `@stylistic`.

Internally, `baseLint.mts` defines the shared rule set and TypeScript naming
conventions; `customPlugins/` provides optional extra rules.

## Standards & conventions

Key enforced conventions include:

- Type aliases must end with `T` and type parameters must start with `T`.
- `ts/no-explicit-any` is an error.
- 2-space indentation, single quotes, no semicolons.
- Max line length 100 (strings/comments excluded).
- Disallow unused imports/vars (via `unused-imports`).

## How to run tests

No automated tests in this package.

## Examples

Use the React config in a consumer app:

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

## Contributing

1. Update rules or configs in `src/`.
2. Keep changes small and documented in this README if behavior changes.
3. Run `bun run lint` and `bun run check-types` before opening a PR.

## License

Not specified in the repository.
