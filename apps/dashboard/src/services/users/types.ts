import type { AvatarId } from '../../assets';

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

export type CreateUser = {
  name: string;
  email: string;
  nickname: string;
  password: string;
};
