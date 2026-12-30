import { LogOut } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslations } from 'use-intl';

import { Button } from '@bazaro/ui';

import { UserAvatar } from '../../../../components';
import { paths } from '../../../../routes';
import { useSidebarUser } from './SidebarUser.hook';

export function SidebarUser() {
  const t = useTranslations('loggedLayout');
  const { currentUser, isLoggingOut, logOut } = useSidebarUser();

  if (!currentUser) return null;

  return (
    <div className="flex items-center gap-2 border-t border-line p-1.5">
      <Link
        to={paths.account}
        title={t('items.account')}
        className="flex min-w-0 flex-1 items-center gap-3 rounded-lg p-1.5 hover:bg-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <UserAvatar name={currentUser.name} avatarId={currentUser.avatar} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">{currentUser.name}</span>
          <span className="block truncate text-xs text-muted">{currentUser.email}</span>
        </span>
      </Link>
      <Button
        variant="ghost"
        size="sm"
        aria-label={t('logout')}
        title={t('logout')}
        isLoading={isLoggingOut}
        onClick={logOut}
        className="size-9 shrink-0 rounded-lg px-0 hover:bg-raised"
      >
        <LogOut aria-hidden className="size-4" />
      </Button>
    </div>
  );
}
