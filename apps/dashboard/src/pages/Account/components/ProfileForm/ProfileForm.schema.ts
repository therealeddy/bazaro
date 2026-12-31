import type { z } from 'zod';

import { profileSchema } from '@bazaro/shared/modules';

export const profileFormSchema = profileSchema.pick({ name: true, nickname: true });

export type ProfileFields = z.infer<typeof profileFormSchema>;
