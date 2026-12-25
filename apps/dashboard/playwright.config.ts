import { existsSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

if (existsSync('.env')) process.loadEnvFile();

const e2eDatabaseUrl = process.env.E2E_DATABASE_URL;

if (!e2eDatabaseUrl?.endsWith('_e2e')) {
  throw new Error('E2E_DATABASE_URL must point to a database whose name ends with _e2e');
}

const isCI = Boolean(process.env.CI);
const API_PORT = 3334;
const DASHBOARD_PORT = 5174;
const apiUrl = `http://localhost:${API_PORT}`;
const dashboardUrl = `http://localhost:${DASHBOARD_PORT}`;

export default defineConfig({
  testDir: './e2e',
  workers: 1,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: dashboardUrl,
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command:
        'pnpm --filter @bazaro/api exec prisma migrate reset --force && pnpm --filter @bazaro/api dev',
      url: `${apiUrl}/health`,
      reuseExistingServer: !isCI,
      env: {
        PORT: String(API_PORT),
        DATABASE_URL: e2eDatabaseUrl,
        DASHBOARD_URL: dashboardUrl,
        SENTRY_DSN: '',
      },
    },
    {
      command: `pnpm build && pnpm preview --port ${DASHBOARD_PORT} --strictPort`,
      url: dashboardUrl,
      reuseExistingServer: !isCI,
      env: {
        VITE_API_URL: apiUrl,
        VITE_SENTRY_DSN: '',
      },
    },
  ],
});
