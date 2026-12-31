'use client';

import NextError from 'next/error';

import { defaultLocale } from '@bazaro/shared/i18n';

export default function NotFound() {
  return (
    <html lang={defaultLocale}>
      <body>
        <NextError statusCode={404} />
      </body>
    </html>
  );
}
