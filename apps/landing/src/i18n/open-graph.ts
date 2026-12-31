import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import type { Locale } from '@bazaro/shared/i18n';

import { getPathname } from './navigation';

type OpenGraphPage = {
  locale: Locale;
  href: string;
  title: string;
  description: string;
};

export async function getOpenGraph({
  locale,
  href,
  title,
  description,
}: OpenGraphPage): Promise<Metadata['openGraph']> {
  const t = await getTranslations({ locale, namespace: 'site' });

  return {
    type: 'website',
    locale: locale.replace('-', '_'),
    siteName: t('name'),
    title,
    description,
    url: getPathname({ locale, href }),
    images: '/opengraph-image',
  };
}
