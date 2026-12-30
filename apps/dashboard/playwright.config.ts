import { existsSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

import { servers } from './e2e/helpers/servers';

if (existsSync('.env')) process.loadEnvFile();

const e2eDatabaseUrl = process.env.E2E_DATABASE_URL;

if (!e2eDatabaseUrl?.endsWith('_e2e')) {
  throw new Error('E2E_DATABASE_URL must point to a database whose name ends with _e2e');
}

const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: './e2e',
  workers: 1,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: servers.dashboardUrl,
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command:
        'pnpm --filter @bazaro/api exec prisma migrate reset --force && pnpm --filter @bazaro/api dev',
      url: `${servers.apiUrl}/health`,
      reuseExistingServer: !isCI,
      env: {
        PORT: String(servers.apiPort),
        API_URL: servers.apiUrl,
        DATABASE_URL: e2eDatabaseUrl,
        DASHBOARD_URL: servers.dashboardUrl,
        SENTRY_DSN: '',
      },
    },
    {
      command: `pnpm build && pnpm preview --port ${servers.dashboardPort} --strictPort`,
      url: servers.dashboardUrl,
      reuseExistingServer: !isCI,
      env: {
        VITE_API_URL: servers.apiUrl,
        VITE_SENTRY_DSN: '',
      },
    },
  ],
});
