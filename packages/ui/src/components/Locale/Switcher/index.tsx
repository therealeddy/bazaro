import { type Locale, locales } from '@bazaro/shared/i18n';

import { flags } from '../../../assets';
import { cn } from '../../../utils';
import { saveLocale } from '../Script';

type LocaleAction =
  | { getHref: (locale: Locale) => string; onSelect?: never; storageKey?: never }
  | { onSelect: (locale: Locale) => void; storageKey?: string; getHref?: never };

export type LocaleSwitcherProps = LocaleAction & {
  label: string;
  selectedLocale: Locale;
  getLocaleLabel: (locale: Locale) => string;
};

export function LocaleSwitcher({
  label,
  selectedLocale,
  getLocaleLabel,
  getHref,
  onSelect,
  storageKey,
}: LocaleSwitcherProps) {
  const Wrapper = getHref ? 'nav' : 'div';

  function select(locale: Locale) {
    if (storageKey) saveLocale(locale, storageKey);

    onSelect?.(locale);
  }

  return (
    <Wrapper
      role={getHref ? undefined : 'group'}
      aria-label={label}
      className="flex items-center gap-0.5 rounded-full border border-line bg-surface p-0.5"
    >
      {locales.map((locale) => {
        const isSelected = locale === selectedLocale;
        const localeLabel = getLocaleLabel(locale);
        const flag = <img src={flags[locale]} alt="" className="h-3.5 w-5 rounded-xs" />;
        const optionProps = {
          title: localeLabel,
          'aria-label': localeLabel,
          className: cn(
            'grid h-7 w-9 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
            isSelected ? 'bg-raised' : 'opacity-50 grayscale hover:opacity-100 hover:grayscale-0',
          ),
        };

        return getHref ? (
          <a
            key={locale}
            href={getHref(locale)}
            hrefLang={locale}
            aria-current={isSelected ? 'true' : undefined}
            {...optionProps}
          >
            {flag}
          </a>
        ) : (
          <button
            key={locale}
            type="button"
            onClick={() => select(locale)}
            aria-pressed={isSelected}
            {...optionProps}
          >
            {flag}
          </button>
        );
      })}
    </Wrapper>
  );
}
