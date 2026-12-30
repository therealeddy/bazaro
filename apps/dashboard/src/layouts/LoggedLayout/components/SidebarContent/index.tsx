import type { ReactNode } from 'react';

import { Logo } from '@bazaro/ui';

import { SidebarNav } from '../SidebarNav';
import { SidebarUser } from '../SidebarUser';

export function SidebarContent({ headerAction }: { headerAction?: ReactNode }) {
  return (
    <>
      <div className="flex h-16 shrink-0 items-center justify-between px-5">
        <Logo className="text-xl" translate="no" />
        {headerAction}
      </div>
      <SidebarNav />
      <SidebarUser />
    </>
  );
}
