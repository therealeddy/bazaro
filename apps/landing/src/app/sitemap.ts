import type { MetadataRoute } from 'next';

import type { Locale } from '@bazaro/shared';

import { env } from '../config';
import { getPathname, routing } from '../i18n';

const homeUrl = (locale: Locale) =>
  new URL(getPathname({ locale, href: '/' }), env.NEXT_PUBLIC_SITE_URL).href;

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(routing.locales.map((locale) => [locale, homeUrl(locale)]));

  return routing.locales.map((locale) => ({
    url: homeUrl(locale),
    changeFrequency: 'monthly',
    priority: 1,
    alternates: { languages },
  }));
}
