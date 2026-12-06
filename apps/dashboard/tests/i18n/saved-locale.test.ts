import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getSavedLocale, saveLocale } from '../../src/i18n';
import { storageKeys } from '../../src/utils';

function createMemoryStorage(): Pick<Storage, 'getItem' | 'setItem'> {
  const items = new Map<string, string>();

  return {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, value),
  };
}

beforeEach(() => {
  vi.stubGlobal('localStorage', createMemoryStorage());
});

describe('getSavedLocale', () => {
  it('falls back to Portuguese when nothing is saved', () => {
    expect(getSavedLocale()).toBe('pt-BR');
  });

  it('returns the saved locale', () => {
    localStorage.setItem(storageKeys.locale, 'en-US');

    expect(getSavedLocale()).toBe('en-US');
  });

  it('falls back to Portuguese when the saved value is not a supported locale', () => {
    localStorage.setItem(storageKeys.locale, 'fr-FR');

    expect(getSavedLocale()).toBe('pt-BR');
  });
});

describe('saveLocale', () => {
  it('saves the locale under the locale storage key', () => {
    saveLocale('en-US');

    expect(localStorage.getItem(storageKeys.locale)).toBe('en-US');
    expect(getSavedLocale()).toBe('en-US');
  });
});
