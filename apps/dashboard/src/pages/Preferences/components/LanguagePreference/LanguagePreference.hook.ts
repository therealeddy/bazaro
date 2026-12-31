import { useLocale } from 'use-intl';

import type { Locale } from '@bazaro/shared/i18n';
import { saveLocale } from '@bazaro/ui';

import { useChangeLocale } from '../../../../i18n';
import { storageKeys } from '../../../../utils';

export function useLanguagePreference() {
  const locale = useLocale();
  const changeLocale = useChangeLocale();

  function selectLocale(nextLocale: Locale) {
    saveLocale(nextLocale, storageKeys.locale);
    changeLocale(nextLocale);
  }

  return { locale, selectLocale };
}
