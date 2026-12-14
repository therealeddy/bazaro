import { beforeEach, describe, expect, it } from 'vitest';

import { getSavedLocale } from '../../../../src';

const STORAGE_KEY = 'test-locale';

beforeEach(() => {
  localStorage.clear();
});

describe('getSavedLocale', () => {
  it('falls back to Portuguese when nothing is saved', () => {
    expect(getSavedLocale(STORAGE_KEY)).toBe('pt-BR');
  });

  it('returns the saved locale', () => {
    localStorage.setItem(STORAGE_KEY, 'en-US');

    expect(getSavedLocale(STORAGE_KEY)).toBe('en-US');
  });

  it('falls back to Portuguese when the saved value is not a supported locale', () => {
    localStorage.setItem(STORAGE_KEY, 'fr-FR');

    expect(getSavedLocale(STORAGE_KEY)).toBe('pt-BR');
  });
});
