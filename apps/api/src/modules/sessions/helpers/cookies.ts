import type { CookieOptions, Request, Response } from 'express';

import { secureCookieOptions } from '../../../utils';
import { ACCESS_TOKEN_MAX_AGE_MS, REFRESH_TOKEN_MAX_AGE_MS } from './tokens';

const cookieNames = {
  accessToken: 'access_token',
  refreshToken: 'refresh_token',
} as const;

const refreshTokenCookieOptions: CookieOptions = {
  ...secureCookieOptions,
  path: '/sessions',
};

export function setSessionCookies(res: Response, accessToken: string, refreshToken: string) {
  res.cookie(cookieNames.accessToken, accessToken, {
    ...secureCookieOptions,
    maxAge: ACCESS_TOKEN_MAX_AGE_MS,
  });

  res.cookie(cookieNames.refreshToken, refreshToken, {
    ...refreshTokenCookieOptions,
    maxAge: REFRESH_TOKEN_MAX_AGE_MS,
  });
}

export function readAccessToken(req: Request): string | undefined {
  return req.cookies[cookieNames.accessToken];
}

export function readRefreshToken(req: Request): string | undefined {
  return req.cookies[cookieNames.refreshToken];
}

export function clearSessionCookies(res: Response) {
  res.clearCookie(cookieNames.accessToken, secureCookieOptions);
  res.clearCookie(cookieNames.refreshToken, refreshTokenCookieOptions);
}
