import { z } from 'zod';

export const passwordRules = {
  length: /^.{8,128}$/s,
  uppercase: /[A-Z]/,
  lowercase: /[a-z]/,
  number: /[0-9]/,
  special: /[^A-Za-z0-9\s]/,
};

export const registerSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().lowercase().pipe(z.email()),
    nickname: z
      .string()
      .trim()
      .regex(/^[a-z0-9_]{3,30}$/),
    password: z
      .string()
      .regex(passwordRules.length)
      .regex(passwordRules.uppercase)
      .regex(passwordRules.lowercase)
      .regex(passwordRules.number)
      .regex(passwordRules.special),
    passwordConfirmation: z.string(),
  })
  .refine(({ password, passwordConfirmation }) => password === passwordConfirmation, {
    path: ['passwordConfirmation'],
    when: () => true,
  });

export type RegisterFields = z.infer<typeof registerSchema>;
