import { useNavigate } from 'react-router';
import { useTranslations } from 'use-intl';

import { paths } from '../../routes';

const currentUser = {
  id: '00000000-0000-0000-0000-000000000000',
  name: 'Pablo Suris',
  email: 'pablo@example.com',
  nickname: 'pozinho',
  createdAt: '2026-11-03T14:20:00.000Z',
};

export function DashboardPage() {
  const t = useTranslations('dashboard');
  const navigate = useNavigate();

  return (
    <main className="p-4">
      <title>{`${t('title')} · Bazaro`}</title>
      <pre>{JSON.stringify(currentUser, null, 2)}</pre>
      <button type="button" onClick={() => navigate(paths.login)} className="[all:revert]">
        {t('logout')}
      </button>
    </main>
  );
}
