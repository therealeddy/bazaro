import { createTranslator, type MessageKeys, type NestedKeyOf } from 'use-intl/core';

import type { Locale } from '@bazaro/shared/i18n';

import { oauthMessages, sessionsMessages, usersMessages } from '../modules';
import enUS from './messages/en-US.json';
import ptBR from './messages/pt-BR.json';

const globalMessages: Record<Locale, typeof ptBR> = {
  'pt-BR': ptBR,
  'en-US': enUS,
};

function buildMessages(locale: Locale) {
  return {
    ...globalMessages[locale],
    users: usersMessages[locale],
    sessions: sessionsMessages[locale],
    oauth: oauthMessages[locale],
  };
}

type Messages = ReturnType<typeof buildMessages>;

export type ModuleName = Exclude<keyof Messages, keyof typeof ptBR>;

const messages: Record<Locale, Messages> = {
  'pt-BR': buildMessages('pt-BR'),
  'en-US': buildMessages('en-US'),
};

export function getTranslator(locale: Locale) {
  return createTranslator({ locale, messages: messages[locale] });
}

export type Translator = ReturnType<typeof getTranslator>;

export type MessageKey = MessageKeys<Messages, NestedKeyOf<Messages>>;

export function isMessageKey(t: Translator, key: string): key is MessageKey {
  return t.has(key as MessageKey);
}
