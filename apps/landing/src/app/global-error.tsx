'use client';

import { useReportError } from '@bazaro/monitoring/next/error';
import { defaultLocale } from '@bazaro/shared';

const globalError = {
  title: 'Algo deu errado',
};

export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useReportError(error);

  return (
    <html lang={defaultLocale}>
      <body>
        <h1>{globalError.title}</h1>
      </body>
    </html>
  );
}
