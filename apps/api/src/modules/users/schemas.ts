import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().lowercase().pipe(z.email()),
  nickname: z
    .string()
    .trim()
    .regex(/^[a-z0-9_]{3,30}$/),
  password: z
    .string()
    .min(8)
    .max(128)
    .regex(/[A-Z]/)
    .regex(/[a-z]/)
    .regex(/[0-9]/)
    .regex(/[^A-Za-z0-9\s]/),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
