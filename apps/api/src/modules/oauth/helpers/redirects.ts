import { env } from '../../../config';
import type { LinkResult } from '../types';

export const dashboardUrls = {
  home: env.DASHBOARD_URL,
  loginFailed: new URL('/login?error=oauth', env.DASHBOARD_URL).href,

  account(linkResult: LinkResult) {
    const url = new URL('/settings/account', env.DASHBOARD_URL);
    url.searchParams.set('google', linkResult);

    return url.href;
  },
};
