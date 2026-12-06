import type { Locale } from '@bazaro/shared';

import type { Messages } from '../i18n';

declare module 'use-intl' {
  interface AppConfig {
    Locale: Locale;
    Messages: Messages;
  }
}
