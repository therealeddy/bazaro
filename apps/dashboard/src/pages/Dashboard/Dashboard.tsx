import { useTranslations } from 'use-intl';

export function DashboardPage() {
  const t = useTranslations('dashboard');

  return (
    <>
      <title>{`${t('title')} · Bazaro`}</title>
      <h1 className="text-2xl font-semibold tracking-[-0.02em]">{t('title')}</h1>
    </>
  );
}
