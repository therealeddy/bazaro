import { existsSync } from 'node:fs';
import { defineConfig } from 'vitest/config';

if (existsSync('.env')) process.loadEnvFile();

const testDatabaseUrl = process.env.TEST_DATABASE_URL;

if (!testDatabaseUrl?.endsWith('_test')) {
  throw new Error('TEST_DATABASE_URL must point to a database whose name ends with _test');
}

process.env.DATABASE_URL = testDatabaseUrl;

export default defineConfig({
  test: {
    globalSetup: './tests/setup/global-setup.ts',
    setupFiles: ['./tests/setup/reset-database.ts'],
    fileParallelism: false,
    coverage: {
      provider: 'v8',
      include: ['src/**'],
      exclude: ['src/generated/**', 'src/**/index.ts', 'src/instrument.ts'],
      reporter: ['text', 'html'],
    },
  },
});
