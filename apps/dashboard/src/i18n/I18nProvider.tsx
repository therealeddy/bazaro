import { type ReactNode, useEffect, useState } from 'react';
import { IntlProvider } from 'use-intl';

import { loadSavedLocale } from '@bazaro/ui';

import { storageKeys } from '../utils';
import { ChangeLocaleContext } from './hooks';
import { getMessages } from './messages';

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState(() => loadSavedLocale(storageKeys.locale));

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <ChangeLocaleContext value={setLocale}>
      <IntlProvider locale={locale} messages={getMessages(locale)}>
        {children}
      </IntlProvider>
    </ChangeLocaleContext>
  );
}
