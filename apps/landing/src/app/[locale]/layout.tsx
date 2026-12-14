import '../../styles/globals.css';

import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import type { Locale } from '@bazaro/shared';
import { ThemeScript } from '@bazaro/ui';

import { brandColors, isIndexable } from '../../config';
import { getPathname, routing, setRouteLocale } from '../../i18n';
import { storageKeys } from '../../utils';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const homePath = (locale: Locale) => getPathname({ locale, href: '/' });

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
    alternates: {
      canonical: homePath(locale),
      languages: {
        ...Object.fromEntries(routing.locales.map((other) => [other, homePath(other)])),
        'x-default': homePath(routing.defaultLocale),
      },
    },
    openGraph: {
      type: 'website',
      locale: locale.replace('-', '_'),
      siteName: t('name'),
      title,
      description,
      url: homePath(locale),
      images: '/opengraph-image',
    },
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
