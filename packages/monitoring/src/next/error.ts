import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';

export function useReportError(error: Error) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);
}
