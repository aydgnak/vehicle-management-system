// @ts-check
import { resolve } from 'node:path'
import antfu from '@antfu/eslint-config'

export default antfu({
  typescript: {
    tsconfigPath: resolve(import.meta.dirname, 'tsconfig.json'),
  },
  ignores: [
    'src/core/database/migrations/**',
  ],
})
