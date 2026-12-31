import type { Locale } from '@bazaro/shared/i18n';

import { brandPanelMessages, loggedLayoutMessages } from '../../layouts';
import {
  accountMessages,
  dashboardMessages,
  errorPageMessages,
  loadingPageMessages,
  loginMessages,
  preferencesMessages,
  registerMessages,
} from '../../pages';
import enUS from './en-US.json';
import ptBR from './pt-BR.json';

const globalMessages: Record<Locale, typeof ptBR> = {
  'pt-BR': ptBR,
  'en-US': enUS,
};

export function getMessages(locale: Locale) {
  return {
    ...globalMessages[locale],
    account: accountMessages[locale],
    brandPanel: brandPanelMessages[locale],
    dashboard: dashboardMessages[locale],
    errorPage: errorPageMessages[locale],
    loadingPage: loadingPageMessages[locale],
    loggedLayout: loggedLayoutMessages[locale],
    login: loginMessages[locale],
    preferences: preferencesMessages[locale],
    register: registerMessages[locale],
  };
}

export type Messages = ReturnType<typeof getMessages>;
