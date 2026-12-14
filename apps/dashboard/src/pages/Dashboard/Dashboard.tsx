import { useTranslations } from 'use-intl';

import { useDashboard } from './Dashboard.hook';

const currentUser = {
  id: '00000000-0000-0000-0000-000000000000',
  name: 'Pablo Suris',
  email: 'pablo@example.com',
  nickname: 'pozinho',
  createdAt: '2026-11-03T14:20:00.000Z',
};

export function DashboardPage() {
  const t = useTranslations('dashboard');
  const { isLoggingOut, logOut } = useDashboard();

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
