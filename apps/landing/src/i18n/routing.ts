import { defineRouting } from 'next-intl/routing';

import { defaultLocale, locales } from '@bazaro/shared';

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: {
    mode: 'as-needed',
    prefixes: { 'en-US': '/en' },
  },
  localeDetection: false,
  localeCookie: false,
});
