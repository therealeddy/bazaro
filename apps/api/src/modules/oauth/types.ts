export type OauthChecks = {
  state: string;
  codeVerifier: string;
};

export type OauthProfile = {
  providerAccountId: string;
  email: string;
  name: string;
  isEmailVerified: boolean;
};

export type LinkResult = 'linked' | 'accountInUse' | 'failed';
