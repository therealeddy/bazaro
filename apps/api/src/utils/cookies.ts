import type { CookieOptions, Response } from 'express';

import { environment } from '@bazaro/monitoring/node';

import { ACCESS_TOKEN_MAX_AGE_MS, REFRESH_TOKEN_MAX_AGE_MS } from './tokens';

export const cookieNames = {
  accessToken: 'access_token',
  refreshToken: 'refresh_token',
} as const;

const accessTokenCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: environment !== 'local',
  sameSite: 'lax',
};

const refreshTokenCookieOptions: CookieOptions = {
  ...accessTokenCookieOptions,
  path: '/sessions',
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
