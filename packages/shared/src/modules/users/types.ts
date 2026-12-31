import type { z } from 'zod';

import type { AvatarId } from './avatars';
import type {
  changePasswordSchema,
  createUserSchema,
  profileSchema,
  updateProfileSchema,
} from './schemas';

export type OauthProvider = 'google';

export type User = {
  id: string;
  name: string;
  email: string;
  nickname: string;
  avatar: AvatarId | null;
  hasPassword: boolean;
  providers: OauthProvider[];
  emailVerifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CreateUserInput = z.infer<typeof createUserSchema>;

export type ProfileInput = z.infer<typeof profileSchema>;

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
