import { describe, expect, it } from 'vitest';

import { getInitials } from '../../src/utils';

describe('getInitials', () => {
  it.each([
    ['Jane Doe', 'JD'],
    ['jane maria doe', 'JD'],
    ['  Jane   Doe  ', 'JD'],
    ['Jane', 'J'],
    ['', ''],
  ])('turns "%s" into "%s"', (name, initials) => {
    expect(getInitials(name)).toBe(initials);
  });
});
