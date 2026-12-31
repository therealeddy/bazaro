import { defaultLocale, isLocale, type Locale, locales } from '@bazaro/shared/i18n';

function parseAcceptLanguage(header: string) {
  return header
    .split(',')
    .map((part) => {
      const [tag = '', ...params] = part.trim().split(';');
      const quality = params.find((param) => param.trim().startsWith('q='));
      return { tag: tag.trim(), weight: quality ? Number(quality.trim().slice(2)) : 1 };
    })
    .filter(({ tag, weight }) => tag && weight > 0)
    .sort((a, b) => b.weight - a.weight)
    .map(({ tag }) => tag);
}

function matchLocale(tag: string): Locale | undefined {
  if (isLocale(tag)) return tag;

  const language = tag.split('-')[0]?.toLowerCase();
  return locales.find((locale) => locale.split('-')[0] === language);
}

export function resolveLocale(acceptLanguage?: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;

  for (const tag of parseAcceptLanguage(acceptLanguage)) {
    const locale = matchLocale(tag);
    if (locale) return locale;
  }

  return defaultLocale;
}
