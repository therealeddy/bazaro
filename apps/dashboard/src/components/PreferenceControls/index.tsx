import { useLocale, useTranslations } from 'use-intl';

import { LocaleSwitcher, ThemeToggle } from '@bazaro/ui';

import { useChangeLocale } from '../../i18n';
import { storageKeys } from '../../utils';

export function PreferenceControls() {
  const themeToggle = useTranslations('themeToggle');
  const localeSwitcher = useTranslations('localeSwitcher');
  const currentLocale = useLocale();
  const changeLocale = useChangeLocale();

  return (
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
  );
}
