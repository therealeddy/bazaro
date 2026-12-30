import { z } from 'zod';

import { nameSchema, nicknameSchema, passwordSchema } from '../../../services/users/schemas';

export const registerSchema = z
  .object({
    name: nameSchema,
    email: z.string().trim().lowercase().pipe(z.email()),
    nickname: nicknameSchema,
    password: passwordSchema,
    passwordConfirmation: z.string(),
  })
  .refine(({ password, passwordConfirmation }) => password === passwordConfirmation, {
    path: ['passwordConfirmation'],
    when: () => true,
  });

export type RegisterFields = z.infer<typeof registerSchema>;
