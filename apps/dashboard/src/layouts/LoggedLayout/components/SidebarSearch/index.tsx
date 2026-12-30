import { Search } from 'lucide-react';
import { useTranslations } from 'use-intl';

import { Input } from '@bazaro/ui';

type SidebarSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export function SidebarSearch({ value, onChange }: SidebarSearchProps) {
  const t = useTranslations('loggedLayout.search');

  return (
    <div className="relative px-3 pb-2">
      <Search
        aria-hidden
        className="pointer-events-none absolute top-[calc(50%-0.25rem)] left-6 size-4 -translate-y-1/2 text-muted"
      />
      <Input
        type="search"
        aria-label={t('label')}
        placeholder={t('placeholder')}
        autoComplete="off"
        spellCheck={false}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 pl-9"
      />
    </div>
  );
}
