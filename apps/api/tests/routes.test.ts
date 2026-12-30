import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type * as Monitoring from '@bazaro/monitoring/node';

async function loadAppInEnvironment(environment: string) {
  vi.resetModules();
  vi.doMock('@bazaro/monitoring/node', async (importOriginal) => ({
    ...(await importOriginal<typeof Monitoring>()),
    environment,
  }));

  const { app } = await import('../src/app');

  return app;
}

afterEach(() => {
  vi.doUnmock('@bazaro/monitoring/node');
});

describe('routes', () => {
  it('offers the Sentry test route outside production', async () => {
    const app = await loadAppInEnvironment('dev');

    const response = await request(app).get('/debug-sentry');

    expect(response.status).toBe(500);
  });

  it('hides the Sentry test route in production', async () => {
    const app = await loadAppInEnvironment('production');

    const response = await request(app).get('/debug-sentry');

    expect(response.status).toBe(404);
  });
});
