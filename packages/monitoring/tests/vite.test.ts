import { afterEach, describe, expect, it, vi } from 'vitest';

import { SENTRY_ORG } from '../src/options';
import { sourceMapsPlugin } from '../src/vite';

const sentryVitePlugin = vi.hoisted(() => vi.fn());

vi.mock('@sentry/vite-plugin', () => ({ sentryVitePlugin }));

function getPluginOptions() {
  sourceMapsPlugin({ project: 'bazaro-dashboard', release: 'abc123' });

  return sentryVitePlugin.mock.lastCall?.[0];
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('sourceMapsPlugin', () => {
  it('uploads the source maps of the release and deletes them from the build', () => {
    expect(getPluginOptions()).toMatchObject({
      org: SENTRY_ORG,
      project: 'bazaro-dashboard',
      telemetry: false,
      release: { name: 'abc123' },
      sourcemaps: { filesToDeleteAfterUpload: ['./dist/**/*.map'] },
    });
  });

  it('turns itself off when there is no auth token', () => {
    vi.stubEnv('SENTRY_AUTH_TOKEN', '');
    expect(getPluginOptions().disable).toBe(true);

    vi.stubEnv('SENTRY_AUTH_TOKEN', 'token');
    expect(getPluginOptions()).toMatchObject({ authToken: 'token', disable: false });
  });
});
