import '../styles/globals.css';

import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';

import icon from '../assets/icon.svg';
import { env, isProduction } from '../config/env';
import { locale } from '../config/locale';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const meta = {
  siteName: 'Bazaro',
  title: 'Bazaro: sua loja de produtos digitais',
  titleTemplate: '%s · Bazaro',
  description:
    'Monte sua loja em minutos e venda qualquer produto digital. Pagamentos, downloads e contas dos clientes ficam por nossa conta.',
};

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: { default: meta.title, template: meta.titleTemplate },
  description: meta.description,
  icons: { icon: { url: icon.src, type: 'image/svg+xml' } },
  openGraph: {
    type: 'website',
    // Open Graph writes locales with an underscore (pt_BR).
    locale: locale.replace('-', '_'),
    siteName: meta.siteName,
    title: meta.title,
    description: meta.description,
    url: '/',
  },
  robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#0a1324' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={locale} className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
