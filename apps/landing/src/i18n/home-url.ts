import type { Locale } from '@bazaro/shared';

import { env } from '../config';
import { getPathname } from './navigation';

export function getHomeUrl(locale: Locale) {
  const url = new URL(getPathname({ locale, href: '/' }), env.NEXT_PUBLIC_SITE_URL);
  return url.href.replace(/\/$/, '');
}
