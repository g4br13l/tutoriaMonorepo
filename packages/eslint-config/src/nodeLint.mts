import antfu from '@antfu/eslint-config'
import { baseEslintConfig } from './baseLint.mjs'



export const nodeEslintConf = antfu({
  ...baseEslintConfig,
})
