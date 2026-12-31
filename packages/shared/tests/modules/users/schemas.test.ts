import { describe, expect, it } from 'vitest';

import {
  changePasswordSchema,
  createUserSchema,
  passwordRules,
  profileSchema,
  updateProfileSchema,
  userSchema,
} from '../../../src/modules';

const password = 'Password123!';

const newUser = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  nickname: 'jane_doe',
  password,
  passwordConfirmation: password,
};

function invalidFields(result: { error?: { issues: { path: PropertyKey[] }[] } }) {
  return result.error?.issues.map(({ path }) => path.join('.'));
}

describe('passwordRules', () => {
  it.each([
    ['length', 'Short1!', false],
    ['length', 'LongEnough1!', true],
    ['uppercase', 'password', false],
    ['uppercase', 'Password', true],
    ['lowercase', 'PASSWORD', false],
    ['lowercase', 'Password', true],
    ['number', 'Password', false],
    ['number', 'Password1', true],
    ['special', 'Password1', false],
    ['special', 'Password1!', true],
  ] as const)('checks the %s rule against %s', (rule, value, isMet) => {
    expect(passwordRules[rule].test(value)).toBe(isMet);
  });
});

describe('createUserSchema', () => {
  it('accepts a valid user and normalizes the email', () => {
    const result = createUserSchema.parse({ ...newUser, email: '  jane@example.com ' });

    expect(result).toEqual(newUser);
  });

  it('names every invalid field', () => {
    const result = createUserSchema.safeParse({
      name: 'J',
      email: 'Jane@example.com',
      nickname: 'Not Valid',
      password: 'weak',
      passwordConfirmation: 'weak',
    });

    expect(invalidFields(result)).toEqual(
      expect.arrayContaining(['name', 'email', 'nickname', 'password']),
    );
  });

  it('refuses a password confirmation that does not match', () => {
    const result = createUserSchema.safeParse({ ...newUser, passwordConfirmation: 'Other123!' });

    expect(invalidFields(result)).toEqual(['passwordConfirmation']);
  });
});

describe('profileSchema', () => {
  it('accepts an avatar from the list or no avatar', () => {
    expect(profileSchema.safeParse({ ...newUser, avatar: 'panda' }).success).toBe(true);
    expect(profileSchema.safeParse({ ...newUser, avatar: null }).success).toBe(true);
  });

  it('refuses an avatar that is not in the list', () => {
    const result = profileSchema.safeParse({ ...newUser, avatar: 'dragon' });

    expect(invalidFields(result)).toEqual(['avatar']);
  });
});

describe('updateProfileSchema', () => {
  it('accepts only some of the fields', () => {
    expect(updateProfileSchema.parse({ name: 'Jane' })).toEqual({ name: 'Jane' });
  });
});

describe('changePasswordSchema', () => {
  const newPassword = 'NewPassword123!';

  it('accepts a change without the current password', () => {
    const input = { newPassword, newPasswordConfirmation: newPassword };

    expect(changePasswordSchema.parse(input)).toEqual(input);
  });

  it('refuses an empty current password', () => {
    const result = changePasswordSchema.safeParse({
      currentPassword: '',
      newPassword,
      newPasswordConfirmation: newPassword,
    });

    expect(invalidFields(result)).toEqual(['currentPassword']);
  });

  it('refuses a new password confirmation that does not match', () => {
    const result = changePasswordSchema.safeParse({
      newPassword,
      newPasswordConfirmation: 'Other123!',
    });

    expect(invalidFields(result)).toEqual(['newPasswordConfirmation']);
  });
});

describe('userSchema', () => {
  const user = {
    id: '01974e5a-6b1c-7a3d-9f2e-4c8b1d0a5e7f',
    name: 'Jane Doe',
    email: 'jane@example.com',
    nickname: 'jane_doe',
    avatar: null,
    hasPassword: true,
    providers: ['google'],
    emailVerifiedAt: null,
    createdAt: '2026-12-31T12:00:00.000Z',
    updatedAt: '2026-12-31T12:00:00.000Z',
  };

  it('accepts the user the API answers', () => {
    expect(userSchema.parse(user)).toEqual(user);
  });

  it('refuses a provider that is not supported', () => {
    const result = userSchema.safeParse({ ...user, providers: ['github'] });

    expect(invalidFields(result)).toEqual(['providers.0']);
  });
});
