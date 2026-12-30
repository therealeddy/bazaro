import '../../styles/globals.css';

import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import { ThemeScript } from '@bazaro/ui';

import { brandColors, isIndexable } from '../../config';
import { getAlternates, getOpenGraph, routing, setRouteLocale } from '../../i18n';
import { storageKeys } from '../../utils';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const HOME_PATH = '/';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale, namespace: 'site' });
  const title = t('title');
  const description = t('description');

  return {
    title: { default: title, template: t('titleTemplate') },
    description,
    alternates: getAlternates(locale, HOME_PATH),
    openGraph: await getOpenGraph({ locale, href: HOME_PATH, title, description }),
    robots: isIndexable ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export const viewport: Viewport = { themeColor: brandColors.navy };

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const locale = await setRouteLocale(params);

  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        <ThemeScript storageKey={storageKeys.theme} />
      </head>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
