import { House, Settings } from 'lucide-react';
import { useState } from 'react';
import { useTranslations } from 'use-intl';

import { paths } from '../../../../routes';
import { SidebarSearch } from '../SidebarSearch';
import { type SidebarItem, SidebarTree } from '../SidebarTree';
import { filterTree } from './filter-tree';

export function SidebarNav() {
  const t = useTranslations('loggedLayout');
  const [query, setQuery] = useState('');

  const items: SidebarItem[] = [
    { id: 'home', label: t('items.home'), icon: House, to: paths.dashboard },
    {
      id: 'settings',
      label: t('items.settings'),
      icon: Settings,
      children: [
        { id: 'account', label: t('items.account'), to: paths.account },
        { id: 'preferences', label: t('items.preferences'), to: paths.preferences },
        { id: 'store', label: t('items.store'), badge: t('soon') },
        { id: 'payments', label: t('items.payments'), badge: t('soon') },
        { id: 'notifications', label: t('items.notifications'), badge: t('soon') },
      ],
    },
  ];

  const trimmedQuery = query.trim();
  const visibleItems = filterTree(items, trimmedQuery);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <SidebarSearch value={query} onChange={setQuery} />
      <nav aria-label={t('navigation')} className="flex-1 overflow-y-auto px-3 py-2">
        {visibleItems.length > 0 ? (
          <SidebarTree items={visibleItems} isSearching={trimmedQuery !== ''} />
        ) : (
          <p role="status" className="px-3 text-sm break-words text-pretty text-muted">
            {t('search.empty', { query: trimmedQuery })}
          </p>
        )}
      </nav>
    </div>
  );
}
