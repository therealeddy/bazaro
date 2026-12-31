import { describe, expect, it } from 'vitest';

import { resolveLocale } from '../../src/utils';

describe('resolveLocale', () => {
  it('falls back to Portuguese without a header', () => {
    expect(resolveLocale(undefined)).toBe('pt-BR');
    expect(resolveLocale('')).toBe('pt-BR');
  });

  it('returns an exact match', () => {
    expect(resolveLocale('en-US')).toBe('en-US');
  });

  it('matches by language when the region differs', () => {
    expect(resolveLocale('en-GB')).toBe('en-US');
    expect(resolveLocale('pt-PT')).toBe('pt-BR');
  });

  it('follows the quality order', () => {
    expect(resolveLocale('fr;q=0.9, en;q=0.8, pt;q=0.5')).toBe('en-US');
  });

  it('falls back to Portuguese for unsupported languages', () => {
    expect(resolveLocale('fr-FR, de;q=0.8')).toBe('pt-BR');
  });
});
