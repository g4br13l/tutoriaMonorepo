# @repo/ui

Shared UI component library for the Tutoria Monorepo. Built with React 19, Tailwind CSS 4, and shadcn/ui components.

## Purpose

This package provides a centralized, reusable component library for all frontend applications in the Tutoria ecosystem. It ensures design consistency, reduces code duplication, and accelerates development across multiple apps.

## Problem & Solution

**Problem**: Multiple frontend applications (`front-admin`, `front-student`) need consistent UI components, theming, and styling. Duplicating components across apps leads to inconsistency and maintenance overhead.

**Solution**: A shared UI package that exports:
- Pre-styled base components (buttons, inputs, tables, etc.)
- Layout components (headers, sidebars, page wrappers)
- Custom hooks for responsive design
- Theme provider with dark/light mode support
- Global CSS with design tokens and utility classes

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2 | UI framework |
| Next.js | 16.x | RSC support & framework integration |
| Tailwind CSS | 4.x | Utility-first styling |
| shadcn/ui | new-york | Component primitives |
| Radix UI | latest | Accessible component primitives |
| TanStack Table | 8.x | Data table functionality |
| class-variance-authority | 0.7.x | Component variants |
| next-themes | 0.4.x | Theme management |
| Lucide React | latest | Icon library |

## Folder Structure

```
packages/ui/
├── src/
│   ├── components/
│   │   ├── base/           # shadcn/ui primitives (button, input, table, etc.)
│   │   ├── layout/         # App layout components (header, sidebar, page)
│   │   │   └── menubar/    # Navigation menu components
│   │   ├── single/         # Single-purpose components (favoriteButton, playButton)
│   │   └── ui/             # Complex UI components
│   │       ├── dataTable/  # TanStack Table implementation
│   │       └── toggleThemeButton/
│   ├── shared/
│   │   ├── react/
│   │   │   ├── hooks/      # Custom React hooks (useResponsive, useIsMobile)
│   │   │   └── providers/  # Context providers (AppThemeProvider)
│   │   └── utils/          # Utility functions (cn, shadcnUtils)
│   ├── styles/
│   │   └── globals.css     # Global styles, CSS variables, custom utilities
│   └── types/
│       └── tanstack-table.d.ts  # Type augmentations
├── components.json         # shadcn/ui configuration
├── eslint.config.mts       # ESLint configuration
├── next.config.ts          # Next.js configuration
├── postcss.config.mjs      # PostCSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json
```

## Installation

This package is internal to the monorepo. Add it as a dependency in your app's `package.json`:

```json
{
  "dependencies": {
    "@repo/ui": "*"
  }
}
```

Then run:

```bash
bun install
```

## Usage

### Importing Components

```tsx
import { Button, Input, Table, AppHeader, AppPage } from '@repo/ui/components'
```

### Importing Global Styles

In your app's root layout or CSS entry point:

```tsx
import '@repo/ui/globals.css'
```

### Importing React Utilities

```tsx
import { AppThemeProvider } from '@repo/ui/reactShared'
```

## Package Exports

The package exposes three entry points:

| Export | Path | Description |
|--------|------|-------------|
| `@repo/ui/components` | `./src/components/index.ts` | All UI components |
| `@repo/ui/globals.css` | `./src/styles/globals.css` | Global styles & CSS variables |
| `@repo/ui/reactShared` | `./src/shared/react/index.ts` | React hooks & providers |

## Available Scripts

```bash
# Run ESLint
bun run lint

# Generate a new component (via Turbo generator)
bun run generate:component

# Type check without emitting
bun run check-types
```

## Component Categories

### Base Components (shadcn/ui)

Foundational components styled with Tailwind CSS:

- `Avatar` - User avatar with fallback
- `Badge` - Status badges and labels
- `Button` - Buttons with variants (default, destructive, outline, secondary, ghost, link)
- `Input` - Text input fields
- `Logo` - Application logo component
- `Separator` - Visual dividers
- `Sheet` - Slide-out panels
- `Sidebar` - Collapsible sidebar navigation
- `Skeleton` - Loading placeholders
- `Table` - Table primitives
- `Tooltip` - Hover tooltips

### Layout Components

Application-level layout components:

- `AppHeader` - Main application header
- `AppPage` - Page wrapper with header and footer
- `AppFooterMenu` - Mobile footer navigation
- `AppSidebar` - Main navigation sidebar
- `appNavItems` - Navigation configuration

### UI Components

Complex, feature-rich components:

- `DataTable` - Full-featured data table with filtering, pagination, and custom renderers
- `ToggleThemeButton` - Dark/light mode toggle

### Single-Purpose Components

Specialized components for specific use cases:

- `FavoriteButton` - Toggle favorite state
- `PlayButton` - Media play button
- `StatusBadge` - Status indicator badge

## Hooks

### `useIsMobile()`

Returns `true` if viewport width is less than 768px.

```tsx
const isMobile = useIsMobile()
```

### `useIsViewportInSize(sizeName)`

Check if viewport is within a specific breakpoint.

```tsx
const isSmall = useIsViewportInSize('sm') // true if < 384px
```

Available breakpoints: `3xs` (256), `2xs` (288), `xs` (320), `sm` (384), `md` (448), `lg` (512), `xl` (576), `2xl` (672), `3xl` (768), `4xl` (896), `5xl` (1024), `6xl` (1152), `7xl` (1280)

### `useIsElementInSize(sizeName, ref)`

Check if an element's width is within a specific breakpoint (container queries).

```tsx
const ref = useRef(null)
const isSmall = useIsElementInSize('md', ref)
```

## Theming

### Theme Provider

Wrap your app with `AppThemeProvider`:

```tsx
import { AppThemeProvider } from '@repo/ui/reactShared'

export default function RootLayout({ children }) {
  return (
    <AppThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </AppThemeProvider>
  )
}
```

### CSS Variables

The theme uses CSS custom properties defined in `globals.css`:

```css
:root {
  --primary: hsl(160 90 48);
  --secondary: hsl(165 90 72);
  --background: oklch(1 0 0);
  --foreground: oklch(0.141 0.005 285.823);
  /* ... more variables */
}

.dark {
  --primary: hsl(160 100 50);
  --background: oklch(0.141 0.005 285.823);
  /* ... dark mode overrides */
}
```

### Custom Utility Classes

The package provides custom Tailwind utilities:

| Utility | Description |
|---------|-------------|
| `f-col` | `display: flex; flex-direction: column` |
| `f-row` | `display: flex; flex-direction: row` |
| `f-row-center` | Flex row with centered items |
| `f-col-center` | Flex column with centered items |
| `ij-center` | `align-items: center; justify-content: center` |
| `page-box` | Page container with gap and border-radius |
| `box` | Content box with max-width and padding |
| `box-x-space` | Horizontal padding responsive utility |

## Component Variants Example

The `Button` component uses `class-variance-authority` for variants:

```tsx
<Button variant="default">Primary</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Icon /></Button>
```

## DataTable Example

```tsx
import { DataTable } from '@repo/ui/components'
import type { CustomColumnDefT } from '@repo/ui/components'

type UserT = { id: string; name: string; email: string }

const columns: CustomColumnDefT<UserT, unknown>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'email', header: 'Email' },
]

export function UsersTable({ users }: { users: UserT[] }) {
  return (
    <DataTable
      columns={columns}
      data={users}
      isPaginated
      perPage={10}
      filterCols={['name', 'email']}
    />
  )
}
```

## shadcn/ui Configuration

The package uses shadcn/ui with the following configuration (`components.json`):

```json
{
  "style": "new-york",
  "rsc": true,
  "tailwind": {
    "baseColor": "zinc",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "ui": "@/components/base",
    "utils": "@/shared/utils/shadcnUtils",
    "hooks": "@/shared/react/hooks"
  },
  "iconLibrary": "lucide"
}
```

## Standards & Conventions

### File Naming

- Components: `PascalCase.tsx` (e.g., `Button.tsx`, `AppHeader.tsx`)
- Hooks: `camelCase.ts` with `use` prefix (e.g., `useResponsive.ts`)
- Types: Suffix with `T` (e.g., `ButtonPropsT`, `ThemeProviderPropsT`)
- Utilities: `camelCase.ts` (e.g., `shadcnUtils.ts`)

### Component Structure

```tsx
'use client' // or 'use server' for RSC

import type { ComponentProps } from 'react'
import { cn } from '@repo/ui/shared/utils/shadcnUtils'

type MyComponentPropsT = {
  customProp?: string
} & ComponentProps<'div'>

export function MyComponent({ customProp, className, ...props }: MyComponentPropsT) {
  return (
    <div className={cn('base-classes', className)} {...props}>
      {/* content */}
    </div>
  )
}
```

### Exports

All components must be exported from `src/components/index.ts`:

```ts
export * from './base/myComponent'
```

## Dependencies

### Runtime Dependencies

- `@radix-ui/*` - Accessible component primitives
- `@tanstack/react-table` - Headless table library
- `class-variance-authority` - Component variant management
- `clsx` + `tailwind-merge` - Class name utilities
- `lucide-react` - Icon library
- `next-themes` - Theme management
- `tw-animate-css` - Animation utilities

### Dev Dependencies

- `@repo/eslint-config` - Shared ESLint configuration
- `@repo/typescript-config` - Shared TypeScript configuration
- `@repo/core` - Core domain types
- `@repo/infra` - Infrastructure utilities
- `tailwindcss` - CSS framework
- `postcss` - CSS processing

## Contributing

1. Create components in the appropriate folder (`base/`, `layout/`, `ui/`, `single/`)
2. Export new components from `src/components/index.ts`
3. Follow the existing naming conventions and patterns
4. Ensure components are accessible and support dark mode
5. Run `bun run lint` and `bun run check-types` before committing

## License

Private - Internal use only within Tutoria Monorepo.
