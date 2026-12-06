export const locales = ['pt-BR', 'en-US'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'pt-BR';

export function isLocale(value: unknown): value is Locale {
  return locales.includes(value as Locale);
}
