import type { Locale } from '@bazaro/shared/i18n';

import type { Messages } from '../i18n';

declare module 'use-intl' {
  interface AppConfig {
    Locale: Locale;
    Messages: Messages;
  }
}
