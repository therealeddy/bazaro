import { useTranslations } from 'use-intl';

import { APP_NAME } from '@bazaro/shared';

export function App() {
  const t = useTranslations('App');

  return (
    <main>
      <h1>{t('title', { appName: APP_NAME })}</h1>
    </main>
  );
}
