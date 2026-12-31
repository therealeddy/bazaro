export type OauthChecks = {
  state: string;
  codeVerifier: string;
};

export type OauthProfile = {
  providerAccountId: string;
  email: string;
  name: string;
};

export type LinkResult = 'linked' | 'accountInUse' | 'failed';
