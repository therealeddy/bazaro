import * as client from 'openid-client';

import type { OauthProvider } from '@bazaro/shared/modules';

import { env } from '../../../config';
import { nicknameFromEmail } from '../../users/helpers';
import type { OauthChecks, OauthProfile } from '../types';

export const GOOGLE_PROVIDER: OauthProvider = 'google';

const GOOGLE_SCOPES = 'openid email profile';

const googleServer: client.ServerMetadata = {
  issuer: 'https://accounts.google.com',
  authorization_endpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
  token_endpoint: 'https://oauth2.googleapis.com/token',
};

const googleConfig = new client.Configuration(
  googleServer,
  env.GOOGLE_CLIENT_ID,
  env.GOOGLE_CLIENT_SECRET,
);

const redirectUri = new URL('/auth/google/callback', env.API_URL).href;

export async function createGoogleAuthorization() {
  const state = client.randomState();
  const codeVerifier = client.randomPKCECodeVerifier();
  const codeChallenge = await client.calculatePKCECodeChallenge(codeVerifier);

  const url = client.buildAuthorizationUrl(googleConfig, {
    redirect_uri: redirectUri,
    scope: GOOGLE_SCOPES,
    state,
    code_challenge: codeChallenge,
    code_challenge_method: 'S256',
  });

  return { url: url.href, state, codeVerifier };
}

export async function fetchGoogleProfile(
  callbackUrl: URL,
  { state, codeVerifier }: OauthChecks,
): Promise<OauthProfile> {
  const tokens = await client.authorizationCodeGrant(googleConfig, callbackUrl, {
    expectedState: state,
    pkceCodeVerifier: codeVerifier,
  });

  const claims = tokens.claims();

  if (!claims || typeof claims.email !== 'string') {
    throw new Error('Google did not return the user email');
  }

  const email = claims.email.toLowerCase();

  return {
    providerAccountId: claims.sub,
    email,
    name: typeof claims.name === 'string' ? claims.name : nicknameFromEmail(email),
    isEmailVerified: claims.email_verified === true,
  };
}
