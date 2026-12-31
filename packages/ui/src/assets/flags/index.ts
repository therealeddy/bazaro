import type { Locale } from '@bazaro/shared/i18n';

import brazilFlag from './brazil.svg';
import unitedStatesFlag from './united-states.svg';

function toSrc(asset: string | { src: string }) {
  return typeof asset === 'string' ? asset : asset.src;
}

export const flags: Record<Locale, string> = {
  'pt-BR': toSrc(brazilFlag),
  'en-US': toSrc(unitedStatesFlag),
};
