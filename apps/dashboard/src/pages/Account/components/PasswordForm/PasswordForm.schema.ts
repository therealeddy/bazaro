import { z } from 'zod';

import { passwordSchema } from '../../../../services/users/schemas';

export function getPasswordFormSchema(hasPassword: boolean) {
  return z
    .object({
      currentPassword: hasPassword ? z.string().min(1) : z.string(),
      newPassword: passwordSchema,
      newPasswordConfirmation: z.string(),
    })
    .refine(({ newPassword, newPasswordConfirmation }) => newPassword === newPasswordConfirmation, {
      path: ['newPasswordConfirmation'],
      when: () => true,
    });
}

export type PasswordFields = z.infer<ReturnType<typeof getPasswordFormSchema>>;
