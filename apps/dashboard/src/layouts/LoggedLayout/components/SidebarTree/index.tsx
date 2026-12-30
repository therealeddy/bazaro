import { ChevronRight } from 'lucide-react';
import { useId, useState } from 'react';
import { NavLink, useLocation } from 'react-router';

import { cn } from '@bazaro/ui';

import type { SidebarItem } from './types';

export type { SidebarItem };

type SidebarTreeProps = {
  items: SidebarItem[];
  isSearching: boolean;
  isNested?: boolean;
};

const treeBranchClassName =
  'relative pl-3 after:absolute after:top-0 after:left-0 after:h-5 after:w-3 after:rounded-bl-lg after:border-b-2 after:border-l-2 after:border-line not-last:before:absolute not-last:before:top-0 not-last:before:-bottom-1 not-last:before:left-0 not-last:before:w-0.5 not-last:before:bg-line';

const itemClassName =
  'flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

function containsPath(item: SidebarItem, pathname: string): boolean {
  return (
    item.to === pathname || (item.children ?? []).some((child) => containsPath(child, pathname))
  );
}

function ItemContent({ item, isActive = false }: { item: SidebarItem; isActive?: boolean }) {
  const Icon = item.icon;

  return (
    <>
      {Icon && <Icon aria-hidden className={cn('size-5 shrink-0', isActive && 'text-primary')} />}
      <span className="truncate">{item.label}</span>
    </>
  );
}

function SidebarTreeLink({ item, to }: { item: SidebarItem; to: string }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        cn(
          itemClassName,
          isActive ? 'bg-raised text-fg' : 'text-muted hover:bg-raised hover:text-fg',
        )
      }
    >
      {({ isActive }) => <ItemContent item={item} isActive={isActive} />}
    </NavLink>
  );
}

function SidebarTreePending({ item }: { item: SidebarItem }) {
  return (
    <div className={cn(itemClassName, 'text-muted opacity-60')}>
      <ItemContent item={item} />
      {item.badge && (
        <span className="ml-auto shrink-0 rounded-full bg-raised px-2 py-0.5 text-xs font-normal">
          {item.badge}
        </span>
      )}
    </div>
  );
}

function SidebarTreeGroup({ item, isSearching }: { item: SidebarItem; isSearching: boolean }) {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(() => containsPath(item, pathname));
  const childrenId = useId();
  const isExpanded = isSearching || isOpen;

  return (
    <>
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={childrenId}
        onClick={() => setIsOpen((open) => !open)}
        className={cn(itemClassName, 'cursor-pointer text-muted hover:bg-raised hover:text-fg')}
      >
        <ItemContent item={item} />
        <ChevronRight
          aria-hidden
          className={cn(
            'ml-auto size-4 shrink-0 motion-safe:transition-transform',
            isExpanded && 'rotate-90',
          )}
        />
      </button>
      {isExpanded && (
        <div id={childrenId} className="ml-5.5">
          <SidebarTree items={item.children ?? []} isSearching={isSearching} isNested />
        </div>
      )}
    </>
  );
}

function SidebarTreeItem({ item, isSearching }: { item: SidebarItem; isSearching: boolean }) {
  if (item.children) return <SidebarTreeGroup item={item} isSearching={isSearching} />;
  if (item.to) return <SidebarTreeLink item={item} to={item.to} />;

  return <SidebarTreePending item={item} />;
}

export function SidebarTree({ items, isSearching, isNested = false }: SidebarTreeProps) {
  return (
    <ul className="flex flex-col gap-1">
      {items.map((item) => (
        <li key={item.id} className={cn(isNested && treeBranchClassName)}>
          <SidebarTreeItem item={item} isSearching={isSearching} />
        </li>
      ))}
    </ul>
  );
}
