import type { Locale } from '@bazaro/shared/i18n';

import type { Messages } from '../i18n/messages';

declare module 'next-intl' {
  interface AppConfig {
    Locale: Locale;
    Messages: Messages;
  }
}
