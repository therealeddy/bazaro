import { createTranslator } from 'use-intl';

import { getMessages } from '../../src/i18n/messages';

export const t = createTranslator({ locale: 'pt-BR', messages: getMessages('pt-BR') });

export const tEnglish = createTranslator({ locale: 'en-US', messages: getMessages('en-US') });
