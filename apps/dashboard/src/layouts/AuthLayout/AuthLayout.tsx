import type { ReactNode } from 'react';
import { useLocale, useTranslations } from 'use-intl';

import { LocaleSwitcher, Logo, ThemeToggle } from '@bazaro/ui';

import { useChangeLocale } from '../../i18n';
import { storageKeys } from '../../utils';
import { BrandPanel } from './components';

export { AuthFooter, AuthHeading, OauthLogin } from './components';

export function AuthLayout({ children }: { children: ReactNode }) {
  const themeToggle = useTranslations('themeToggle');
  const localeSwitcher = useTranslations('localeSwitcher');
  const currentLocale = useLocale();
  const changeLocale = useChangeLocale();

  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="flex flex-col p-6 sm:p-10">
        <header className="flex h-9 items-center justify-between lg:justify-end">
          <Logo className="text-xl lg:hidden" translate="no" />
          <div className="flex items-center gap-2">
            <LocaleSwitcher
              label={localeSwitcher('label')}
              selectedLocale={currentLocale}
              getLocaleLabel={(locale) => localeSwitcher(`locales.${locale}`)}
              onSelect={changeLocale}
              storageKey={storageKeys.locale}
            />
            <ThemeToggle label={themeToggle('label')} storageKey={storageKeys.theme} />
          </div>
        </header>
        <main className="flex flex-1 items-center py-8">
          <div className="mx-auto w-full max-w-md">{children}</div>
        </main>
      </div>
      <BrandPanel />
    </div>
  );
}
