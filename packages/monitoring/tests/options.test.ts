import { describe, expect, it } from 'vitest';

import { buildInitOptions } from '../src/options';

describe('buildInitOptions', () => {
  it('disables Sentry when there is no DSN', () => {
    expect(buildInitOptions({})).toEqual({
      dsn: undefined,
      enabled: false,
      environment: 'local',
    });
  });

  it('enables Sentry when there is a DSN', () => {
    const options = buildInitOptions({ dsn: 'https://key@sentry.example/1' });

    expect(options.enabled).toBe(true);
    expect(options.dsn).toBe('https://key@sentry.example/1');
  });

  it('falls back to the local environment when it is empty', () => {
    expect(buildInitOptions({ environment: '' }).environment).toBe('local');
  });

  it('keeps the given environment', () => {
    expect(buildInitOptions({ environment: 'production' }).environment).toBe('production');
  });

  it('adds the release only when there is one', () => {
    expect(buildInitOptions({ release: 'abc123' })).toHaveProperty('release', 'abc123');
    expect(buildInitOptions({ release: '' })).not.toHaveProperty('release');
  });
});
