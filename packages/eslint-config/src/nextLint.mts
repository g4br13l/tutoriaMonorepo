import antfu from '@antfu/eslint-config'
import pluginNext from '@next/eslint-plugin-next'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import { baseEslintConfig, typescriptNamingRules } from './baseLint.mjs'



export const nextLintConfig = antfu(
  {
    // Enable Next.js support (includes Next.js plugin and React Hooks)
    nextjs: true,
    jsx: true,
    // Disable editor mode to ensure all rules run (may impact performance)
    isInEditor: false,
    ignores: ['**/*.md', '**/*.mdx'],
  },
  {
    plugins: {
      'jsx-a11y': jsxA11y,
      ...baseEslintConfig?.plugins,
    },

    settings: {
      next: {
        rootDir: ['apps/*/'],
      },
    },

    rules: {
      ...pluginNext.configs.recommended.rules,
      ...pluginNext.configs['core-web-vitals'].rules,

      // Next.js link checking for App Router
      // ⚠️ KNOWN ISSUE: This rule has limited/unreliable App Router support
      // It was designed for Pages Router and may not detect app/ directory pages
      // Manual code review is required to ensure <Link> is used for internal navigation
      'next/no-html-link-for-pages': ['error', 'src/app'],
      'next/no-img-element': 'error',

      ...jsxA11y.configs.recommended.rules,
      ...jsxA11y.configs.strict.rules,

      // Override jsx-a11y anchor rules for better accessibility
      'jsx-a11y/anchor-is-valid': ['error', {
        components: ['Link'],
        specialLink: ['hrefLeft', 'hrefRight'],
        aspects: ['invalidHref', 'preferButton'],
      }],
      'jsx-a11y/anchor-has-content': 'error',
      'jsx-a11y/no-static-element-interactions': 'warn',

      'jsx-a11y/alt-text': ['error', {
        'elements': ['img', 'object', 'area', 'input[type="image"]'],
        'img': ['Image', 'AvatarImage'],
        'object': [],
        'area': [],
        'input[type="image"]': [],
      }],
      ...baseEslintConfig?.rules,
      // React scope no longer necessary with new JSX transform
      'react/react-in-jsx-scope': 'off',
      // Disable automatic spacing enforcement between JSX children
      'react/jsx-child-element-spacing': 'off',
      'style/jsx-child-element-spacing': 'off',
      'style/jsx-one-expression-per-line': 'off',
    },
  },
  // @ts-expect-error - Type inference issue with rule array format
  typescriptNamingRules,
  // {
  //   files: ['**/*.md', '**/*.mdx'],
  //   rules: {
  //     'style/max-len': 'off',
  //     'import/no-unused-imports': 'off',
  //     'import/'
  //   },
  // },
)
