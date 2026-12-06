import { describe, expect, it } from 'vitest';

import { cn } from '../../src';

describe('cn', () => {
  it('joins the given classes', () => {
    expect(cn('flex', 'gap-2')).toBe('flex gap-2');
  });

  it('skips falsy values', () => {
    expect(cn('flex', false, null, undefined, 'gap-2')).toBe('flex gap-2');
  });

  it('keeps the last of two conflicting Tailwind classes', () => {
    expect(cn('px-4 text-sm', 'px-6')).toBe('text-sm px-6');
  });
});
