import type { Locale } from '@bazaro/shared/i18n';

import type { Translator } from '../i18n';

declare global {
  namespace Express {
    interface Locals {
      locale: Locale;
      t: Translator;
      userId: string;
    }
  }
}

export {};
