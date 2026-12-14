import { defaultLocale, isLocale, type Locale } from '@bazaro/shared';

export function getSavedLocale(storageKey: string): Locale {
  const savedLocale = localStorage.getItem(storageKey);
  return isLocale(savedLocale) ? savedLocale : defaultLocale;
}
