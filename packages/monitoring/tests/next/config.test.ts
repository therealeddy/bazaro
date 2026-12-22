import { afterEach, describe, expect, it, vi } from 'vitest';

import { withMonitoring } from '../../src/next/config';
import { SENTRY_ORG } from '../../src/options';

const withSentryConfig = vi.hoisted(() => vi.fn());

vi.mock('@sentry/nextjs/config', () => ({ withSentryConfig }));

const nextConfig = { transpilePackages: ['@bazaro/ui'] };

function getSentryOptions() {
  withMonitoring(nextConfig, { project: 'bazaro-landing' });

  return withSentryConfig.mock.lastCall?.[1];
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('withMonitoring', () => {
  it('wraps the Next config with the project in the Sentry organization', () => {
    const options = getSentryOptions();

    expect(withSentryConfig).toHaveBeenLastCalledWith(nextConfig, expect.anything());
    expect(options).toMatchObject({ org: SENTRY_ORG, project: 'bazaro-landing', telemetry: false });
  });

  it('uploads the source maps only when there is an auth token', () => {
    vi.stubEnv('SENTRY_AUTH_TOKEN', '');
    expect(getSentryOptions().sourcemaps).toEqual({ disable: true });

    vi.stubEnv('SENTRY_AUTH_TOKEN', 'token');
    expect(getSentryOptions()).toMatchObject({
      authToken: 'token',
      sourcemaps: { disable: false },
    });
  });

  it('shows the Sentry logs only in CI', () => {
    vi.stubEnv('CI', '');
    expect(getSentryOptions().silent).toBe(true);

    vi.stubEnv('CI', 'true');
    expect(getSentryOptions().silent).toBe(false);
  });
});
