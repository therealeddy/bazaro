import * as client from 'openid-client';
import { z } from 'zod';

import type { OauthProvider } from '@bazaro/shared/modules';

import { env } from '../../../config';
import { nicknameFromEmail } from '../../users/helpers';
import type { OauthChecks, OauthProfile } from '../types';

export const GOOGLE_PROVIDER: OauthProvider = 'google';

const googleConfig = new client.Configuration(
  {
    issuer: 'https://accounts.google.com',
    authorization_endpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
    token_endpoint: 'https://oauth2.googleapis.com/token',
  },
  env.GOOGLE_CLIENT_ID,
  env.GOOGLE_CLIENT_SECRET,
);

const authorizationParams = {
  redirect_uri: new URL('/auth/google/callback', env.API_URL).href,
  scope: 'openid email profile',
  code_challenge_method: 'S256',
};

const verifiedClaimsSchema = z.object({
  sub: z.string(),
  email: z.string().toLowerCase(),
  email_verified: z.literal(true),
  name: z.string().optional().catch(undefined),
});

async function exchangeCodeForClaims(callbackUrl: URL, { state, codeVerifier }: OauthChecks) {
  const tokens = await client.authorizationCodeGrant(googleConfig, callbackUrl, {
    expectedState: state,
    pkceCodeVerifier: codeVerifier,
  });

  return tokens.claims();
}

export async function createGoogleAuthorization() {
  const state = client.randomState();
  const codeVerifier = client.randomPKCECodeVerifier();
  const codeChallenge = await client.calculatePKCECodeChallenge(codeVerifier);

  const url = client.buildAuthorizationUrl(googleConfig, {
    ...authorizationParams,
    state,
    code_challenge: codeChallenge,
  });

  return { url: url.href, state, codeVerifier };
}

export async function fetchGoogleProfile(
  callbackUrl: URL,
  { state, codeVerifier }: Partial<OauthChecks>,
): Promise<OauthProfile | null> {
  if (!state || !codeVerifier) {
    return null;
  }

  const claims = await exchangeCodeForClaims(callbackUrl, { state, codeVerifier }).catch(
    () => null,
  );
  const { success, data } = verifiedClaimsSchema.safeParse(claims);

  if (!success) {
    return null;
  }

  return {
    providerAccountId: data.sub,
    email: data.email,
    name: data.name ?? nicknameFromEmail(data.email),
  };
}
