import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const init = vi.hoisted(() => vi.fn());

vi.mock('@sentry/node', () => ({ init, setupExpressErrorHandler: vi.fn() }));

async function loadNodeMonitoring() {
  return import('../src/node');
}

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv('SENTRY_ENVIRONMENT', undefined);
  vi.stubEnv('RAILWAY_ENVIRONMENT_NAME', undefined);
  init.mockClear();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('environment', () => {
  it('uses the environment set for Sentry', async () => {
    vi.stubEnv('SENTRY_ENVIRONMENT', 'staging');
    vi.stubEnv('RAILWAY_ENVIRONMENT_NAME', 'dev');

    const { environment } = await loadNodeMonitoring();

    expect(environment).toBe('staging');
  });

  it('falls back to the Railway environment', async () => {
    vi.stubEnv('RAILWAY_ENVIRONMENT_NAME', 'dev');

    const { environment } = await loadNodeMonitoring();

    expect(environment).toBe('dev');
  });

  it('falls back to local when no environment is set', async () => {
    const { environment } = await loadNodeMonitoring();

    expect(environment).toBe('local');
  });
});

describe('initMonitoring', () => {
  it('starts Sentry with the DSN, the environment and the release', async () => {
    vi.stubEnv('SENTRY_DSN', 'https://key@sentry.example/1');
    vi.stubEnv('RAILWAY_ENVIRONMENT_NAME', 'dev');
    vi.stubEnv('SENTRY_RELEASE', 'abc123');
    const { initMonitoring } = await loadNodeMonitoring();

    initMonitoring();

    expect(init).toHaveBeenCalledWith({
      dsn: 'https://key@sentry.example/1',
      enabled: true,
      environment: 'dev',
      release: 'abc123',
    });
  });
});
