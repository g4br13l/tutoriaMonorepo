import antfu from '@antfu/eslint-config'
import { baseEslintConfig } from './baseLint.mts'



export const reactLintConf = antfu({
  ...baseEslintConfig,
  react: true,
  rules: {
    ...baseEslintConfig?.rules,
    // Disable deprecated/non-existent rules from eslint-plugin-react
    'react/no-comment-textnodes': 'off',
    // Disable non-existent rules from eslint-plugin-react-hooks-extra
    // These rules don't exist in the current version of the plugin
    'react-hooks-extra/no-unnecessary-use-prefix': 'off',
    'react-hooks-extra/prefer-use-state-lazy-initialization': 'off',
  },
})
