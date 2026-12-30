import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import { getAlternates, getOpenGraph, routing, setRouteLocale } from '../../../i18n';
import { Footer, Header, PrivacyPolicy } from '../../../sections';

const PRIVACY_PATH = '/privacy';

export const revalidate = 86400;
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/privacy'>): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale, namespace: 'privacy' });
  const title = t('metaTitle');
  const description = t('metaDescription');

  return {
    title,
    description,
    alternates: getAlternates(locale, PRIVACY_PATH),
    openGraph: await getOpenGraph({ locale, href: PRIVACY_PATH, title, description }),
  };
}

export default async function Privacy({ params }: PageProps<'/[locale]/privacy'>) {
  await setRouteLocale(params);

  return (
    <>
      <Header path={PRIVACY_PATH} />
      <main>
        <PrivacyPolicy />
      </main>
      <Footer />
    </>
  );
}
