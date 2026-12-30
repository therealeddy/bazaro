import type { MetadataRoute } from 'next';

import { getPageUrl, routing } from '../i18n';

type SitemapPage = Pick<MetadataRoute.Sitemap[number], 'changeFrequency' | 'priority'> & {
  href: string;
};

const PAGES: SitemapPage[] = [
  { href: '/', changeFrequency: 'monthly', priority: 1 },
  { href: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ href, ...page }) => {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [locale, getPageUrl(locale, href)]),
    );

    return routing.locales.map((locale) => ({
      url: getPageUrl(locale, href),
      ...page,
      alternates: { languages },
    }));
  });
}
