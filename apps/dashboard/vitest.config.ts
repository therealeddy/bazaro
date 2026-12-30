import { defineConfig } from 'vitest/config';

import { coverageConfig } from '@bazaro/config/vitest/coverage';

export default defineConfig({
  test: {
    include: ['tests/**/*.test.{ts,tsx}'],
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    env: { VITE_API_URL: 'http://api.test' },
    coverage: coverageConfig({ exclude: ['src/main.tsx'] }),
  },
});
