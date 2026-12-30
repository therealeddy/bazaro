import type { Locale } from '@bazaro/shared';

import enUS from './en-US.json';
import ptBR from './pt-BR.json';

export const loggedLayoutMessages: Record<Locale, typeof ptBR> = {
  'pt-BR': ptBR,
  'en-US': enUS,
};
