import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: [
    'src/index.ts',
  ],
  platform: 'neutral',
  format: [
    'esm',
    'cjs',
  ],
  dts: {
    sourcemap: true,
  },
  exports: true,
  publint: true,
  attw: true,
  checks: {
    legacyCjs: false,
  },
})
