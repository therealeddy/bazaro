import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('env', () => {
  it('reads the environment variables', async () => {
    vi.stubEnv('PORT', '4000');

    const { env } = await import('../../src/config/env');

    expect(env.PORT).toBe(4000);
  });

  it('refuses to start without a valid configuration', async () => {
    vi.stubEnv('JWT_SECRET', 'too-short');

    await expect(import('../../src/config/env')).rejects.toThrow('Invalid environment variables');
  });
});
