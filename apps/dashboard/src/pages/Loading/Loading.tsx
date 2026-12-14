import { useTranslations } from 'use-intl';

import { Spinner } from '@bazaro/ui';

export function LoadingPage() {
  const t = useTranslations('loadingPage');

  return (
    <div role="status" className="grid min-h-dvh place-items-center">
      <Spinner className="size-8 text-primary" />
      <span className="sr-only">{t('label')}</span>
    </div>
  );
}
