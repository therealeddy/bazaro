import { LogOut } from 'lucide-react';
import { useTranslations } from 'use-intl';

import { Button } from '@bazaro/ui';

import { getInitials } from '../../../../utils';
import { useSidebarUser } from './SidebarUser.hook';

export function SidebarUser() {
  const t = useTranslations('loggedLayout');
  const { currentUser, isLoggingOut, logOut } = useSidebarUser();

  if (!currentUser) return null;

  return (
    <div className="flex items-center gap-3 border-t border-line p-3">
      <span
        aria-hidden
        className="grid size-9 shrink-0 place-items-center rounded-full bg-raised text-xs font-semibold"
      >
        {getInitials(currentUser.name)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{currentUser.name}</p>
        <p className="truncate text-xs text-muted">{currentUser.email}</p>
      </div>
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
