import { describe, expect, it } from 'vitest';

import { nicknameFromEmail, withRandomSuffix } from '../../../../src/modules/users/helpers';

describe('nicknameFromEmail', () => {
  it('turns the part before the @ into a valid nickname', () => {
    expect(nicknameFromEmail('Jane.Doe+shop@gmail.com')).toBe('jane_doe_shop');
  });

  it('fills a nickname that is too short', () => {
    expect(nicknameFromEmail('jo@gmail.com')).toBe('jo_');
  });

  it('leaves room for the suffix in a long nickname', () => {
    expect(nicknameFromEmail(`${'a'.repeat(40)}@gmail.com`)).toHaveLength(25);
  });
});

describe('withRandomSuffix', () => {
  it('adds four digits to the nickname', () => {
    expect(withRandomSuffix('jane_doe')).toMatch(/^jane_doe_\d{4}$/);
  });
});
