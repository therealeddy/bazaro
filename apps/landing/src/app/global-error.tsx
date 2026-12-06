'use client';

import { useReportError } from '@bazaro/monitoring/next/error';

export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useReportError(error);

  return (
    <html lang="en-US">
      <body>
        <h1>Something went wrong</h1>
      </body>
    </html>
  );
}
