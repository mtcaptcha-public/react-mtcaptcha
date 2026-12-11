import { defineConfig } from 'tsup';

const shared = {
  format: ['esm', 'cjs'] as ['esm', 'cjs'],
  dts: true,
  sourcemap: false,
  clean: false,
  target: 'es2018' as const,
  outDir: 'lib',
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  splitting: false,
  treeshake: true,
};

export default defineConfig([
  {
    ...shared,
    entry: { index: 'src/index.ts' },
  },
  {
    ...shared,
    entry: { server: 'src/server.ts' },
  },
]);
