'use client';

import { useReportError } from '@bazaro/monitoring/next/error';

import { locale } from '../config/locale';

const globalError = {
  title: 'Algo deu errado',
};

export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useReportError(error);

  return (
    <html lang={locale}>
      <body>
        <h1>{globalError.title}</h1>
      </body>
    </html>
  );
}
