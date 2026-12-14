import { useTranslations } from 'use-intl';

import { useDashboard } from './Dashboard.hook';

export function DashboardPage() {
  const t = useTranslations('dashboard');
  const { currentUser, isLoggingOut, logOut } = useDashboard();

  return (
    <main className="p-4">
      <title>{`${t('title')} · Bazaro`}</title>
      <pre>{JSON.stringify(currentUser, null, 2)}</pre>
      <button type="button" disabled={isLoggingOut} onClick={logOut} className="[all:revert]">
        {t('logout')}
      </button>
    </main>
  );
}
