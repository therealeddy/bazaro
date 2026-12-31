import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.ts', 'src/instrument.ts'],
  platform: 'node',
  format: 'esm',
  sourcemap: true,
  fixedExtension: false,
  noExternal: [/^@bazaro\/shared\//],
});
