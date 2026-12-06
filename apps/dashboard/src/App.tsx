import { useTranslations } from 'use-intl';

export function App() {
  const t = useTranslations('App');

  return (
    <main>
      <h1>{t('title')}</h1>
    </main>
  );
}
