import { z } from 'zod';

export const nameSchema = z.string().trim().min(2).max(100);

export const nicknameSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9_]{3,30}$/);
