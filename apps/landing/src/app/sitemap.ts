import type { MetadataRoute } from 'next';

import { getHomeUrl, routing } from '../i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    routing.locales.map((locale) => [locale, getHomeUrl(locale)]),
  );

  return routing.locales.map((locale) => ({
    url: getHomeUrl(locale),
    changeFrequency: 'monthly',
    priority: 1,
    alternates: { languages },
  }));
}
