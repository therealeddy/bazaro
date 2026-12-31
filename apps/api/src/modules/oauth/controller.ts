import type { Request, Response } from 'express';

import { env } from '../../config';
import { readSessionUserId, setSessionCookies } from '../sessions/helpers';
import {
  clearOauthCookies,
  createGoogleAuthorization,
  dashboardUrls,
  fetchGoogleProfile,
  GOOGLE_PROVIDER,
  type OauthIntent,
  readOauthCookies,
  setOauthCookies,
} from './helpers';
import { oauthService } from './service';

async function redirectToGoogle(res: Response, intent: OauthIntent) {
  const { url, state, codeVerifier } = await createGoogleAuthorization();

  setOauthCookies(res, { state, codeVerifier, intent });
  res.redirect(url);
}

export const oauthController = {
  async logInWithGoogle(_req: Request, res: Response) {
    await redirectToGoogle(res, 'login');
  },

  async linkGoogle(_req: Request, res: Response) {
    await redirectToGoogle(res, 'link');
  },

  async handleGoogleCallback(req: Request, res: Response) {
    const { intent, ...checks } = readOauthCookies(req);
    const profile = await fetchGoogleProfile(new URL(req.originalUrl, env.API_URL), checks);

    clearOauthCookies(res);

    if (intent === 'link') {
      const userId = await readSessionUserId(req);
      const linkResult =
        userId && profile ? await oauthService.link(userId, GOOGLE_PROVIDER, profile) : 'failed';

      res.redirect(dashboardUrls.account(linkResult));
      return;
    }

    if (!profile) {
      res.redirect(dashboardUrls.loginFailed);
      return;
    }

    const { accessToken, refreshToken } = await oauthService.logIn(GOOGLE_PROVIDER, profile);

    setSessionCookies(res, accessToken, refreshToken);
    res.redirect(dashboardUrls.home);
  },

  async unlinkGoogle(_req: Request, res: Response) {
    await oauthService.unlink(res.locals.userId, GOOGLE_PROVIDER);

    res.status(204).end();
  },
};
