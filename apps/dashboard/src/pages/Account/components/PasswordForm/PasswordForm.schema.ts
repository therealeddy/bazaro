import { z } from 'zod';

import { changePasswordSchema } from '@bazaro/shared/modules';

export function getPasswordFormSchema(hasPassword: boolean) {
  return changePasswordSchema.safeExtend({
    currentPassword: hasPassword ? z.string().min(1) : z.string(),
  });
}

export type PasswordFields = z.infer<ReturnType<typeof getPasswordFormSchema>>;
