import type antfu from '@antfu/eslint-config'
// import suffixAutoCorrect from '../customPlugins/typeAndInterfaceSuffix'



export type AntfuParamsConfigT = Parameters<typeof antfu>[0]

export const baseEslintConfig: AntfuParamsConfigT = {
  type: 'app',
  formatters: true,
  stylistic: {
    indent: 2,
    semi: false,
    quotes: 'single',
  },
  typescript: {
    overrides: {
      'ts/consistent-type-definitions': ['error', 'type'],
      'ts/no-explicit-any': 'error',
      // "@typescript-eslint/no-unsafe-any": "error",
      // "@typescript-eslint/no-unsafe-assignment": "error",
      // "@typescript-eslint/no-unsafe-call": "error",
      // "@typescript-eslint/no-unsafe-member-access": "error",
      // "@typescript-eslint/no-unsafe-return": "error",
      // "@typescript-eslint/no-unsafe-argument": "error",
      'ts/no-empty-object-type': 'warn',
      // Naming convention rules moved to separate export (typescriptNamingRules)
    },
  },
  // plugins: {
  //   suffix: suffixAutoCorrect,
  // },
  rules: {
    'ts/consistent-type-definitions': ['error', 'type'],
    // Naming convention rules moved to typescript.overrides to only apply to TS files
    /* 'suffix/type-interface-suffix': 'warn', */
    'style/arrow-parens': ['warn', 'always'],
    'style/padded-blocks': ['warn', { blocks: 'start' }],
    /* 'style/padding-line-between-statements': [
      'warn',
      { blankLine: 'always', prev: 'function', next: '*' },
      { blankLine: 'always', prev: 'export', next: '*' },
      { blankLine: 'always', prev: '*', next: 'export' },
      { blankLine: 'always', prev: 'block-like', next: '*' }
    ], */
    'no-console': 'warn',
    'jsonc/sort-keys': 'off',
    'style/max-len': ['warn', { code: 100, ignoreStrings: true, ignoreComments: true }],
    'style/no-multiple-empty-lines': ['warn', { max: 3 }],
    'import/newline-after-import': ['warn', { count: 3 }],
    'unused-imports/no-unused-imports': 'error',
    'unused-imports/no-unused-vars': 'error',
    'antfu/curly': ['off'],
    // 'style/brace-style': ['off'],
    'antfu/if-newline': ['off'],
    'style/operator-linebreak': ['warn', 'before', {
      overrides: {
        '=': 'after',
      },
    }],
  },
}

// TypeScript-specific naming convention rules to be applied only to TS files
// This must be added as a separate config object in antfu() to properly scope to TS files
export const typescriptNamingRules = {
  files: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts'],
  rules: {
    '@typescript-eslint/naming-convention': ['warn',
      // Type aliases should end with 'T'
      {
        selector: 'typeAlias',
        format: ['PascalCase'],
        suffix: ['T'],
      },
      // Generic type parameters should start with 'T'
      {
        selector: 'typeParameter',
        format: ['PascalCase'],
        prefix: ['T'],
      }],
  },
}
