import { describe, expect, it } from 'vitest';

import { defaultLocale, isLocale, locales } from '../../src/i18n';

describe('locales', () => {
  it('includes the default locale', () => {
    expect(locales).toContain(defaultLocale);
  });
});

describe('isLocale', () => {
  it('accepts every supported locale', () => {
    for (const locale of locales) {
      expect(isLocale(locale)).toBe(true);
    }
  });

  it('rejects unsupported or malformed values', () => {
    expect(isLocale('fr-FR')).toBe(false);
    expect(isLocale('pt-br')).toBe(false);
    expect(isLocale('en')).toBe(false);
    expect(isLocale('')).toBe(false);
    expect(isLocale(null)).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });
});
