import type { z } from 'zod';

import type {
  changePasswordSchema,
  createUserSchema,
  oauthProviderSchema,
  profileSchema,
  updateProfileSchema,
  userSchema,
} from './schemas';

export type OauthProvider = z.infer<typeof oauthProviderSchema>;

export type User = z.infer<typeof userSchema>;

export type CreateUserInput = z.infer<typeof createUserSchema>;

export type ProfileInput = z.infer<typeof profileSchema>;

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
