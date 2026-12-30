import { afterEach, describe, expect, it, vi } from 'vitest';

async function importFlags() {
  const { flags } = await import('../../../src/assets/flags');

  return flags;
}

afterEach(() => {
  vi.doUnmock('../../../src/assets/flags/brazil.svg');
  vi.doUnmock('../../../src/assets/flags/united-states.svg');
  vi.resetModules();
});

describe('flags', () => {
  it('uses the address of the flag when the bundler gives a string', async () => {
    vi.doMock('../../../src/assets/flags/brazil.svg', () => ({ default: '/brazil.svg' }));
    vi.doMock('../../../src/assets/flags/united-states.svg', () => ({
      default: '/united-states.svg',
    }));

    expect(await importFlags()).toEqual({
      'pt-BR': '/brazil.svg',
      'en-US': '/united-states.svg',
    });
  });

  it('uses the address of the flag when the bundler gives an object', async () => {
    vi.doMock('../../../src/assets/flags/brazil.svg', () => ({
      default: { src: '/_next/brazil.svg' },
    }));
    vi.doMock('../../../src/assets/flags/united-states.svg', () => ({
      default: { src: '/_next/united-states.svg' },
    }));

    expect(await importFlags()).toEqual({
      'pt-BR': '/_next/brazil.svg',
      'en-US': '/_next/united-states.svg',
    });
  });
});
