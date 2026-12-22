import { defineConfig } from 'vitest/config';

import { coverageConfig } from '@bazaro/config/vitest/coverage';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    coverage: coverageConfig(),
  },
});
