import type { Request, Response } from 'express';

import { env } from '../../config';
import {
  clearOauthCookies,
  readOauthCookies,
  setOauthCookies,
  setSessionCookies,
} from '../../utils';
import { createGoogleAuthorization, fetchGoogleProfile, GOOGLE_PROVIDER } from './helpers';
import { oauthService } from './service';

const loginFailedUrl = new URL('/login?error=oauth', env.DASHBOARD_URL).href;

async function tryFetchGoogleProfile(req: Request) {
  const { state, codeVerifier } = readOauthCookies(req);

  if (!state || !codeVerifier) {
    return null;
  }

  const callbackUrl = new URL(req.originalUrl, env.API_URL);

  return fetchGoogleProfile(callbackUrl, { state, codeVerifier }).catch(() => null);
}

export const oauthController = {
  async redirectToGoogle(_req: Request, res: Response) {
    const { url, state, codeVerifier } = await createGoogleAuthorization();

    setOauthCookies(res, state, codeVerifier);
    res.redirect(url);
  },

  async handleGoogleCallback(req: Request, res: Response) {
    const profile = await tryFetchGoogleProfile(req);

    clearOauthCookies(res);

    if (!profile?.isEmailVerified) {
      res.redirect(loginFailedUrl);
      return;
    }

    const { accessToken, refreshToken } = await oauthService.logIn(GOOGLE_PROVIDER, profile);

    setSessionCookies(res, accessToken, refreshToken);
    res.redirect(env.DASHBOARD_URL);
  },
};
