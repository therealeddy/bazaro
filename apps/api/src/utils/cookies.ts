import type { CookieOptions, Request, Response } from 'express';

import { environment } from '@bazaro/monitoring/node';

import { ACCESS_TOKEN_MAX_AGE_MS, REFRESH_TOKEN_MAX_AGE_MS } from './tokens';

export const cookieNames = {
  accessToken: 'access_token',
  refreshToken: 'refresh_token',
  oauthState: 'oauth_state',
  oauthCodeVerifier: 'oauth_code_verifier',
  oauthIntent: 'oauth_intent',
} as const;

const OAUTH_MAX_AGE_MS = 10 * 60 * 1000;

const accessTokenCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: environment !== 'local',
  sameSite: 'lax',
};

const refreshTokenCookieOptions: CookieOptions = {
  ...accessTokenCookieOptions,
  path: '/sessions',
};

const oauthCookieOptions: CookieOptions = {
  ...accessTokenCookieOptions,
  path: '/auth',
};

export function setSessionCookies(res: Response, accessToken: string, refreshToken: string) {
  res.cookie(cookieNames.accessToken, accessToken, {
    ...accessTokenCookieOptions,
    maxAge: ACCESS_TOKEN_MAX_AGE_MS,
  });

  res.cookie(cookieNames.refreshToken, refreshToken, {
    ...refreshTokenCookieOptions,
    maxAge: REFRESH_TOKEN_MAX_AGE_MS,
  });
}

export function clearSessionCookies(res: Response) {
  res.clearCookie(cookieNames.accessToken, accessTokenCookieOptions);
  res.clearCookie(cookieNames.refreshToken, refreshTokenCookieOptions);
}

export type OauthIntent = 'login' | 'link';

type OauthCookies = {
  state: string;
  codeVerifier: string;
  intent: OauthIntent;
};

export function setOauthCookies(res: Response, { state, codeVerifier, intent }: OauthCookies) {
  const options = { ...oauthCookieOptions, maxAge: OAUTH_MAX_AGE_MS };

  res.cookie(cookieNames.oauthState, state, options);
  res.cookie(cookieNames.oauthCodeVerifier, codeVerifier, options);
  res.cookie(cookieNames.oauthIntent, intent, options);
}

export function readOauthCookies(req: Request): Partial<OauthCookies> {
  return {
    state: req.cookies[cookieNames.oauthState],
    codeVerifier: req.cookies[cookieNames.oauthCodeVerifier],
    intent: req.cookies[cookieNames.oauthIntent] === 'link' ? 'link' : 'login',
  };
}

export function clearOauthCookies(res: Response) {
  res.clearCookie(cookieNames.oauthState, oauthCookieOptions);
  res.clearCookie(cookieNames.oauthCodeVerifier, oauthCookieOptions);
  res.clearCookie(cookieNames.oauthIntent, oauthCookieOptions);
}
