import { createContext, useContext } from 'react';

import type { Locale } from '@bazaro/shared/i18n';

type ChangeLocale = (locale: Locale) => void;

export const ChangeLocaleContext = createContext<ChangeLocale | null>(null);

export function useChangeLocale(): ChangeLocale {
  const changeLocale = useContext(ChangeLocaleContext);

  if (!changeLocale) throw new Error('useChangeLocale must be used inside I18nProvider');

  return changeLocale;
}
