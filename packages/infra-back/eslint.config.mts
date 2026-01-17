import { bunEslintConf } from '@repo/eslint-config/bunLint'



export default [
  {
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  ...bunEslintConf,
  {
    files: ['**/*.ts'],
  },
]
