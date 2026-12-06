import '../styles/globals.css';

import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';

import { ThemeScript } from '@bazaro/ui';

import icon from '../assets/icon.svg';
import { brandColors, env, isProduction, locale, site, themeStorageKey } from '../config';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: { default: site.title, template: site.titleTemplate },
  description: site.description,
  icons: { icon: { url: icon.src, type: 'image/svg+xml' } },
  openGraph: {
    type: 'website',
    locale: locale.replace('-', '_'),
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: '/',
  },
  robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: brandColors.navy };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        <ThemeScript storageKey={themeStorageKey} />
      </head>
      <body>{children}</body>
    </html>
  );
}
