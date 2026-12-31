import type { Locale } from '@bazaro/shared/i18n';

import { env } from '../config';
import { getPathname } from './navigation';
import { routing } from './routing';

export function getPageUrl(locale: Locale, href: string) {
  const url = new URL(getPathname({ locale, href }), env.NEXT_PUBLIC_SITE_URL);
  return url.href.replace(/\/$/, '');
}

export function getHomeUrl(locale: Locale) {
  return getPageUrl(locale, '/');
}

export function getAlternates(locale: Locale, href: string) {
  const path = (other: Locale) => getPathname({ locale: other, href });

  return {
    canonical: path(locale),
    languages: {
      ...Object.fromEntries(routing.locales.map((other) => [other, path(other)])),
      'x-default': path(routing.defaultLocale),
    },
  };
}
