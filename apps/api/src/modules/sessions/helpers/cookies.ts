import type { CookieOptions, Request, Response } from 'express';

import { secureCookieOptions } from '../../../utils';
import {
  ACCESS_TOKEN_MAX_AGE_MS,
  getUserIdFromAccessToken,
  REFRESH_TOKEN_MAX_AGE_MS,
} from './tokens';

export const sessionCookieNames = {
  accessToken: 'access_token',
  refreshToken: 'refresh_token',
} as const;

const refreshTokenCookieOptions: CookieOptions = {
  ...secureCookieOptions,
  path: '/sessions',
};

export function setSessionCookies(res: Response, accessToken: string, refreshToken: string) {
  res.cookie(sessionCookieNames.accessToken, accessToken, {
    ...secureCookieOptions,
    maxAge: ACCESS_TOKEN_MAX_AGE_MS,
  });

  res.cookie(sessionCookieNames.refreshToken, refreshToken, {
    ...refreshTokenCookieOptions,
    maxAge: REFRESH_TOKEN_MAX_AGE_MS,
  });
}

export async function readSessionUserId(req: Request) {
  const accessToken: string | undefined = req.cookies[sessionCookieNames.accessToken];

  return accessToken ? getUserIdFromAccessToken(accessToken) : null;
}

export function readRefreshToken(req: Request): string | undefined {
  return req.cookies[sessionCookieNames.refreshToken];
}

export function clearSessionCookies(res: Response) {
  res.clearCookie(sessionCookieNames.accessToken, secureCookieOptions);
  res.clearCookie(sessionCookieNames.refreshToken, refreshTokenCookieOptions);
}
