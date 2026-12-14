import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTranslations } from 'use-intl';

import { ToastProvider } from '@bazaro/ui';

import { AppRoutes } from './routes';

const queryClient = new QueryClient();

export function App() {
  const t = useTranslations('toast');

  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider label={t('label')} listLabel={t('listLabel')} closeLabel={t('close')}>
        <AppRoutes />
      </ToastProvider>
    </QueryClientProvider>
  );
}
