import { Menu } from 'lucide-react';
import { Outlet } from 'react-router';
import { useTranslations } from 'use-intl';

import { Button, Logo } from '@bazaro/ui';

import { PreferenceControls } from '../../components';
import { Sidebar, SidebarDrawer } from './components';
import { useLoggedLayout } from './LoggedLayout.hook';

export function LoggedLayout() {
  const t = useTranslations('loggedLayout');
  const { isMenuOpen, setIsMenuOpen } = useLoggedLayout();

  return (
    <div className="flex min-h-dvh">
      <Sidebar />
      <SidebarDrawer open={isMenuOpen} onOpenChange={setIsMenuOpen} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between gap-4 bg-bg px-4 sm:px-10 lg:justify-end">
          <div className="flex items-center gap-2 lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              aria-label={t('openMenu')}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(true)}
              className="size-9 rounded-lg px-0 hover:bg-raised"
            >
              <Menu aria-hidden className="size-5" />
            </Button>
            <Logo className="text-lg" translate="no" />
          </div>
          <PreferenceControls />
        </header>
        <main className="flex-1 px-4 pb-10 sm:px-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
