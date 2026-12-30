import type { Request, Response } from 'express';

import { env } from '../../config';
import {
  clearOauthCookies,
  cookieNames,
  getUserIdFromAccessToken,
  type OauthIntent,
  readOauthCookies,
  setOauthCookies,
  setSessionCookies,
} from '../../utils';
import { createGoogleAuthorization, fetchGoogleProfile, GOOGLE_PROVIDER } from './helpers';
import { oauthService } from './service';
import type { LinkResult, OauthProfile } from './types';

const loginFailedUrl = new URL('/login?error=oauth', env.DASHBOARD_URL).href;

function getAccountUrl(result: LinkResult) {
  const url = new URL('/settings/account', env.DASHBOARD_URL);
  url.searchParams.set('google', result);

  return url.href;
}

async function redirectToGoogle(res: Response, intent: OauthIntent) {
  const { url, state, codeVerifier } = await createGoogleAuthorization();

  setOauthCookies(res, { state, codeVerifier, intent });
  res.redirect(url);
}

async function tryFetchGoogleProfile(req: Request) {
  const { state, codeVerifier } = readOauthCookies(req);

  if (!state || !codeVerifier) {
    return null;
  }

  const callbackUrl = new URL(req.originalUrl, env.API_URL);

  return fetchGoogleProfile(callbackUrl, { state, codeVerifier }).catch(() => null);
}

async function getLoggedUserId(req: Request) {
  const accessToken: string | undefined = req.cookies[cookieNames.accessToken];

  return accessToken ? getUserIdFromAccessToken(accessToken) : null;
}

async function linkGoogleAccount(req: Request, profile: OauthProfile | null) {
  const userId = await getLoggedUserId(req);

  if (!userId || !profile?.isEmailVerified) {
    return 'failed';
  }

  return oauthService.link(userId, GOOGLE_PROVIDER, profile);
}

async function logInWithGoogle(res: Response, profile: OauthProfile | null) {
  if (!profile?.isEmailVerified) {
    res.redirect(loginFailedUrl);
    return;
  }

  const { accessToken, refreshToken } = await oauthService.logIn(GOOGLE_PROVIDER, profile);

  setSessionCookies(res, accessToken, refreshToken);
  res.redirect(env.DASHBOARD_URL);
}

export const oauthController = {
  async logInWithGoogle(_req: Request, res: Response) {
    await redirectToGoogle(res, 'login');
  },

  async linkGoogle(_req: Request, res: Response) {
    await redirectToGoogle(res, 'link');
  },

  async handleGoogleCallback(req: Request, res: Response) {
    const { intent } = readOauthCookies(req);
    const profile = await tryFetchGoogleProfile(req);

    clearOauthCookies(res);

    if (intent === 'link') {
      res.redirect(getAccountUrl(await linkGoogleAccount(req, profile)));
      return;
    }

    await logInWithGoogle(res, profile);
  },

  async unlinkGoogle(_req: Request, res: Response) {
    await oauthService.unlink(res.locals.userId, GOOGLE_PROVIDER);

    res.status(204).end();
  },
};
