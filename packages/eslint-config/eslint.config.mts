import antfu from '@antfu/eslint-config'
import { baseEslintConfig } from './src/baseLint.mts'



export default antfu({
  ...baseEslintConfig,
})
