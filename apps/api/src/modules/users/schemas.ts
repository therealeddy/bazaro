import { z } from 'zod';

import { avatarIds } from '@bazaro/shared';

const nameSchema = z.string().trim().min(2).max(100);

const nicknameSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9_]{3,30}$/);

const passwordSchema = z
  .string()
  .min(8)
  .max(128)
  .regex(/[A-Z]/)
  .regex(/[a-z]/)
  .regex(/[0-9]/)
  .regex(/[^A-Za-z0-9\s]/);

export const createUserSchema = z.object({
  name: nameSchema,
  email: z.string().trim().lowercase().pipe(z.email()),
  nickname: nicknameSchema,
  password: passwordSchema,
});

export const updateProfileSchema = z
  .object({
    name: nameSchema,
    nickname: nicknameSchema,
    avatar: z.enum(avatarIds).nullable(),
  })
  .partial();

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1).optional(),
  newPassword: passwordSchema,
});

export type CreateUserInput = z.infer<typeof createUserSchema>;

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
