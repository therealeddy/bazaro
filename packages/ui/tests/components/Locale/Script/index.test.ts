import { beforeEach, describe, expect, it } from 'vitest';

import { loadSavedLocale } from '../../../../src';

const STORAGE_KEY = 'test-locale';

beforeEach(() => {
  localStorage.clear();
});

describe('loadSavedLocale', () => {
  it('falls back to Portuguese when nothing is saved', () => {
    expect(loadSavedLocale(STORAGE_KEY)).toBe('pt-BR');
  });

  it('returns the saved locale', () => {
    localStorage.setItem(STORAGE_KEY, 'en-US');

    expect(loadSavedLocale(STORAGE_KEY)).toBe('en-US');
  });

  it('falls back to Portuguese when the saved value is not a supported locale', () => {
    localStorage.setItem(STORAGE_KEY, 'fr-FR');

    expect(loadSavedLocale(STORAGE_KEY)).toBe('pt-BR');
  });
});
