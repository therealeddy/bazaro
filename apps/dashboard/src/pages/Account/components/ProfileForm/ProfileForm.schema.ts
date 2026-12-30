import { z } from 'zod';

import { nameSchema, nicknameSchema } from '../../../../services/users/schemas';

export const profileSchema = z.object({
  name: nameSchema,
  nickname: nicknameSchema,
});

export type ProfileFields = z.infer<typeof profileSchema>;
