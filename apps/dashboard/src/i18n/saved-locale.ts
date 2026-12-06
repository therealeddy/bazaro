import { defaultLocale, isLocale, type Locale } from '@bazaro/shared';

import { storageKeys } from '../utils';

export function getSavedLocale(): Locale {
  const saved = localStorage.getItem(storageKeys.locale);
  return isLocale(saved) ? saved : defaultLocale;
}

export function saveLocale(locale: Locale) {
  localStorage.setItem(storageKeys.locale, locale);
}
