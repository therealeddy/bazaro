import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { APP_NAME } from '@bazaro/shared';

import { locale } from '../config';

export const metadata: Metadata = {
  title: `${APP_NAME} Storefront`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
