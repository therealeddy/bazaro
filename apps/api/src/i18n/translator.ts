import { createTranslator } from 'use-intl/core';

import type { Locale } from '@bazaro/shared';

import enUS from './messages/en-US.json';
import ptBR from './messages/pt-BR.json';

const messages: Record<Locale, typeof ptBR> = {
  'pt-BR': ptBR,
  'en-US': enUS,
};

export function getTranslator(locale: Locale) {
  return createTranslator({ locale, messages: messages[locale] });
}

export type Translator = ReturnType<typeof getTranslator>;

export type ErrorMessageKey = keyof typeof ptBR.errors;

type ValidationMessageKey = keyof typeof ptBR.validation;

export function isValidationMessageKey(key: string): key is ValidationMessageKey {
  return key in ptBR.validation;
}
