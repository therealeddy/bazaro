import { QueryClientProvider } from '@tanstack/react-query';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { useTranslations } from 'use-intl';

import { ToastProvider } from '@bazaro/ui';

import { queryClient } from './config';
import { AppRoutes } from './routes';

export function App() {
  const t = useTranslations('toast');

  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider label={t('label')} listLabel={t('listLabel')} closeLabel={t('close')}>
        <AppRoutes />
      </ToastProvider>
      <Analytics />
      <SpeedInsights />
    </QueryClientProvider>
  );
}
