import type { Locale } from '@bazaro/shared/i18n';

import enUS from './en-US.json';
import ptBR from './pt-BR.json';

export type Messages = typeof ptBR;

export const messages: Record<Locale, Messages> = {
  'pt-BR': ptBR,
  'en-US': enUS,
};
