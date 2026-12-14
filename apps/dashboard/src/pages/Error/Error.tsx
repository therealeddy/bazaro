import { useTranslations } from 'use-intl';

import { Button, Logo } from '@bazaro/ui';

export function ErrorPage() {
  const t = useTranslations('errorPage');

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center p-6 text-center">
      <title>{`${t('title')} · Bazaro`}</title>
      <Logo className="text-xl" translate="no" />
      <h1 className="mt-10 text-2xl font-semibold tracking-tight text-balance">{t('title')}</h1>
      <p className="mt-2 max-w-sm text-sm text-pretty text-muted">{t('description')}</p>
      <Button onClick={() => window.location.reload()} className="mt-8 rounded-lg">
        {t('retry')}
      </Button>
    </main>
  );
}
