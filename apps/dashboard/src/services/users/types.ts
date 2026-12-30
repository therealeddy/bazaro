import type { AvatarId } from '@bazaro/shared';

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

export type UpdateProfile = Partial<Pick<User, 'name' | 'nickname' | 'avatar'>>;

export type ChangePassword = {
  currentPassword?: string;
  newPassword: string;
};

export type CreateUser = {
  name: string;
  email: string;
  nickname: string;
  password: string;
};
