import { X } from 'lucide-react';
import type { MouseEvent } from 'react';
import { useTranslations } from 'use-intl';

import { Button, Drawer, DrawerClose } from '@bazaro/ui';

import { SidebarContent } from '../SidebarContent';

type SidebarDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function SidebarDrawer({ open, onOpenChange }: SidebarDrawerProps) {
  const t = useTranslations('loggedLayout');

  function closeOnLinkClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target instanceof Element && event.target.closest('a')) {
      onOpenChange(false);
    }
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange} title={t('navigation')} className="lg:hidden">
      <div className="flex min-h-0 flex-1 flex-col" onClick={closeOnLinkClick}>
        <SidebarContent
          headerAction={
            <DrawerClose asChild>
              <Button
                variant="ghost"
                size="sm"
                aria-label={t('closeMenu')}
                className="size-9 rounded-lg px-0 hover:bg-raised"
              >
                <X aria-hidden className="size-5" />
              </Button>
            </DrawerClose>
          }
        />
      </div>
    </Drawer>
  );
}
