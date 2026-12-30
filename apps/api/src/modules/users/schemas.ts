import { z } from 'zod';

import { avatarIds } from '@bazaro/shared';

const nameSchema = z.string().trim().min(2).max(100);

const nicknameSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9_]{3,30}$/);

export const createUserSchema = z.object({
  name: nameSchema,
  email: z.string().trim().lowercase().pipe(z.email()),
  nickname: nicknameSchema,
  password: z
    .string()
    .min(8)
    .max(128)
    .regex(/[A-Z]/)
    .regex(/[a-z]/)
    .regex(/[0-9]/)
    .regex(/[^A-Za-z0-9\s]/),
});

export const updateProfileSchema = z
  .object({
    name: nameSchema,
    nickname: nicknameSchema,
    avatar: z.enum(avatarIds).nullable(),
  })
  .partial();

export type CreateUserInput = z.infer<typeof createUserSchema>;

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
