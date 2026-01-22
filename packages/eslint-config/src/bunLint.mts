import stylistic from '@stylistic/eslint-plugin'
import importLite from 'eslint-plugin-import-lite'
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'



export const bunEslintConf = defineConfig([

  stylistic.configs.recommended,
  tseslint.configs.recommended,
  importLite.configs.recommended,

  globalIgnores([
    '**/dist/**',
    '.dist/**',
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'node_modules/**',
    '**/node_modules/**',
  ]),

  {
    plugins: {
      '@style': stylistic,
    },

    rules: {

      '@stylistic/indent': ['warn', 2],
      '@stylistic/quotes': ['warn', 'single', { avoidEscape: true, allowTemplateLiterals: 'always' }],
      '@stylistic/padded-blocks': ['off'],
      '@stylistic/comma-dangle': ['warn', 'always-multiline'],
      '@stylistic/jsx-quotes': ['warn', 'prefer-double'],
      '@stylistic/comma-spacing': ['warn', { before: false, after: true }],
      '@stylistic/max-len': ['warn', { code: 100, ignoreStrings: true, ignoreComments: true }],
      '@stylistic/no-multiple-empty-lines': ['warn', { max: 3 }],
      'import-lite/newline-after-import': ['warn', { count: 3 }],
      '@stylistic/object-curly-spacing': ['warn', 'always'],
      '@stylistic/arrow-parens': ['warn', 'always'],

      // Enforce one property/element per line in multiline objects/arrays
      '@stylistic/object-property-newline': ['warn', { allowAllPropertiesOnSameLine: true }],
      /* '@stylistic/object-pattern-newline': ['warn', { allowAllPropertiesOnSameLine: true }], */
      '@stylistic/function-paren-newline': ['error', 'multiline-arguments'],
      '@stylistic/array-element-newline': ['warn', 'consistent'],
      '@stylistic/linebreak-style': ['error', 'unix'],

      '@stylistic/operator-linebreak': ['warn', 'after', {
        overrides: {
          '?': 'before',
          ':': 'before',
        },
      }],

      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-empty-object-type': 'warn',
      '@typescript-eslint/no-unused-vars': ['warn', {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
      }],
      '@typescript-eslint/naming-convention': ['warn', {
        selector: 'typeLike',
        format: ['PascalCase'],
        suffix: ['T'],
      }, {
        selector: 'typeParameter',
        format: ['PascalCase'],
        prefix: ['T'],
      }],

      // 'no-restricted-imports': ['error', {
      //   patterns: [
      //     {
      //       group: [
      //         '*.tb',
      //         '*.data',
      //         '*.seed',
      //         '*/*.tb',
      //         '*/*.data',
      //         '*/*.seed',
      //         '**/*.tb',
      //         '**/*.data',
      //         '**/*.seed',
      //       ],
      //       message: 'Import from *.main barrel file instead of .tb, .data, or .seed files directly',
      //     },
      //   ],
      // }],

    },
  },
])
