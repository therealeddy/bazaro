export type OauthAccountInput = {
  provider: string;
  providerAccountId: string;
};

export type CreateUserWithOauthInput = OauthAccountInput & {
  email: string;
  name: string;
};
