import { type ReactNode, useEffect } from 'react';
import { IntlProvider } from 'use-intl';

import type { Locale } from '@bazaro/shared';

import { messages } from './messages';

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <IntlProvider locale={locale} messages={messages[locale]}>
      {children}
    </IntlProvider>
  );
}
