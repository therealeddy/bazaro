import type { CookieOptions } from 'express';

import { environment } from '@bazaro/monitoring/node';

export const secureCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: environment !== 'local',
  sameSite: 'lax',
};
