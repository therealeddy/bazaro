import { defaultLocale, isLocale, type Locale } from '@bazaro/shared/i18n';

export function loadSavedLocale(storageKey: string): Locale {
  const savedLocale = localStorage.getItem(storageKey);
  return isLocale(savedLocale) ? savedLocale : defaultLocale;
}

export function saveLocale(locale: Locale, storageKey: string) {
  localStorage.setItem(storageKey, locale);
}
