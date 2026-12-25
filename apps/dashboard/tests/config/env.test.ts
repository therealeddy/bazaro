import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('env', () => {
  it('reads the API address', async () => {
    const { env } = await import('../../src/config/env');

    expect(env.VITE_API_URL).toBe(import.meta.env.VITE_API_URL);
  });

  it('refuses to start without a valid API address', async () => {
    vi.stubEnv('VITE_API_URL', 'not-an-address');

    await expect(import('../../src/config/env')).rejects.toThrow('Invalid environment variables');
  });
});
