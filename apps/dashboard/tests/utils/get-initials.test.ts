import { describe, expect, it } from 'vitest';

import { getInitials } from '../../src/utils';

describe('getInitials', () => {
  it('returns the first letter of the first and last names', () => {
    expect(getInitials('Lorem Ipsum')).toBe('LI');
  });

  it('ignores middle names', () => {
    expect(getInitials('Lorem Dolor Ipsum')).toBe('LI');
  });

  it('returns a single letter for a single name', () => {
    expect(getInitials('Lorem')).toBe('L');
  });

  it('uppercases the initials', () => {
    expect(getInitials('lorem ipsum')).toBe('LI');
  });

  it('ignores extra spaces', () => {
    expect(getInitials('  Lorem   Ipsum  ')).toBe('LI');
  });

  it('returns an empty string for an empty name', () => {
    expect(getInitials('   ')).toBe('');
  });
});
