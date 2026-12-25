import { defineConfig } from 'vitest/config';

import { coverageConfig } from '@bazaro/config/vitest/coverage';

export default defineConfig({
  test: {
    coverage: coverageConfig({
      exclude: ['src/react.ts', 'src/next/client.ts', 'src/next/server.ts', 'src/next/error.ts'],
    }),
  },
});
