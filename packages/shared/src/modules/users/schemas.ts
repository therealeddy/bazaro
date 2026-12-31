import { z } from 'zod';

import { avatarIds } from './avatars';

export const passwordRules = {
  length: /^.{8,128}$/s,
  uppercase: /[A-Z]/,
  lowercase: /[a-z]/,
  number: /[0-9]/,
  special: /[^A-Za-z0-9\s]/,
};

const nameSchema = z.string().trim().min(2).max(100);

const emailSchema = z.string().trim().lowercase().pipe(z.email());

const nicknameSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9_]{3,30}$/);

const passwordSchema = z
  .string()
  .regex(passwordRules.length)
  .regex(passwordRules.uppercase)
  .regex(passwordRules.lowercase)
  .regex(passwordRules.number)
  .regex(passwordRules.special);

export const createUserSchema = z
  .object({
    name: nameSchema,
    email: emailSchema,
    nickname: nicknameSchema,
    password: passwordSchema,
    passwordConfirmation: z.string(),
  })
  .refine(({ password, passwordConfirmation }) => password === passwordConfirmation, {
    path: ['passwordConfirmation'],
    when: () => true,
  });

export const profileSchema = z.object({
  name: nameSchema,
  nickname: nicknameSchema,
  avatar: z.enum(avatarIds).nullable(),
});

export const updateProfileSchema = profileSchema.partial();

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1).optional(),
    newPassword: passwordSchema,
    newPasswordConfirmation: z.string(),
  })
  .refine(({ newPassword, newPasswordConfirmation }) => newPassword === newPasswordConfirmation, {
    path: ['newPasswordConfirmation'],
    when: () => true,
  });

export const oauthProviderSchema = z.enum(['google']);

export const userSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  email: z.email(),
  nickname: z.string(),
  avatar: z.enum(avatarIds).nullable(),
  hasPassword: z.boolean(),
  providers: z.array(oauthProviderSchema),
  emailVerifiedAt: z.iso.datetime().nullable(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});
