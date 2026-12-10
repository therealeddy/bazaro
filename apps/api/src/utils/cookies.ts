import type { CookieOptions, Response } from 'express';

import { environment } from '@bazaro/monitoring/node';

import { ACCESS_TOKEN_MAX_AGE_MS, REFRESH_TOKEN_MAX_AGE_MS } from './tokens';

export const cookieNames = {
  accessToken: 'access_token',
  refreshToken: 'refresh_token',
} as const;

const baseCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: environment !== 'local',
  sameSite: 'lax',
};

export function setSessionCookies(res: Response, accessToken: string, refreshToken: string) {
  res.cookie(cookieNames.accessToken, accessToken, {
    ...baseCookieOptions,
    maxAge: ACCESS_TOKEN_MAX_AGE_MS,
  });

  res.cookie(cookieNames.refreshToken, refreshToken, {
    ...baseCookieOptions,
    path: '/sessions',
    maxAge: REFRESH_TOKEN_MAX_AGE_MS,
  });
}
