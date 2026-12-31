import type { OauthProvider } from '@bazaro/shared/modules';

export type OauthAccountInput = {
  provider: OauthProvider;
  providerAccountId: string;
};

export type CreateUserWithOauthInput = OauthAccountInput & {
  email: string;
  name: string;
};
