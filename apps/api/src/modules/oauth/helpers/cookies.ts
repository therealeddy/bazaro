import type { CookieOptions, Request, Response } from 'express';

import { secureCookieOptions } from '../../../utils';

const cookieNames = {
  state: 'oauth_state',
  codeVerifier: 'oauth_code_verifier',
  intent: 'oauth_intent',
} as const;

const OAUTH_MAX_AGE_MS = 10 * 60 * 1000;

const oauthCookieOptions: CookieOptions = {
  ...secureCookieOptions,
  path: '/auth',
};

export type OauthIntent = 'login' | 'link';

type OauthCookies = {
  state: string;
  codeVerifier: string;
  intent: OauthIntent;
};

export function setOauthCookies(res: Response, { state, codeVerifier, intent }: OauthCookies) {
  const options = { ...oauthCookieOptions, maxAge: OAUTH_MAX_AGE_MS };

  res.cookie(cookieNames.state, state, options);
  res.cookie(cookieNames.codeVerifier, codeVerifier, options);
  res.cookie(cookieNames.intent, intent, options);
}

export function readOauthCookies(req: Request): Partial<OauthCookies> {
  return {
    state: req.cookies[cookieNames.state],
    codeVerifier: req.cookies[cookieNames.codeVerifier],
    intent: req.cookies[cookieNames.intent] === 'link' ? 'link' : 'login',
  };
}

export function clearOauthCookies(res: Response) {
  res.clearCookie(cookieNames.state, oauthCookieOptions);
  res.clearCookie(cookieNames.codeVerifier, oauthCookieOptions);
  res.clearCookie(cookieNames.intent, oauthCookieOptions);
}
