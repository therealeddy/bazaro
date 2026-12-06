import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { locale } from '../config';

export const metadata: Metadata = {
  title: 'Bazaro Storefront',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
