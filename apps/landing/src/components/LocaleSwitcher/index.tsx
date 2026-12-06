import Image, { type StaticImageData } from 'next/image';
import NextLink from 'next/link';
import { useLocale, useTranslations } from 'next-intl';

import type { Locale } from '@bazaro/shared';
import { cn } from '@bazaro/ui';

import brazilFlag from '../../assets/flags/brazil.svg';
import unitedStatesFlag from '../../assets/flags/united-states.svg';
import { getPathname, routing } from '../../i18n';

const FLAGS: Record<Locale, StaticImageData> = {
  'pt-BR': brazilFlag,
  'en-US': unitedStatesFlag,
};

export function LocaleSwitcher() {
  const t = useTranslations('LocaleSwitcher');
  const currentLocale = useLocale();

  return (
    <nav
      aria-label={t('label')}
      className="flex items-center gap-0.5 rounded-full border border-line bg-surface p-0.5"
    >
      {routing.locales.map((locale) => {
        const isCurrent = locale === currentLocale;

        return (
          <NextLink
            key={locale}
            href={getPathname({ locale, href: '/' })}
            hrefLang={locale}
            lang={locale}
            title={t(`locales.${locale}`)}
            aria-current={isCurrent ? 'true' : undefined}
            className={cn(
              'grid h-7 w-9 place-items-center rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
              isCurrent ? 'bg-raised' : 'opacity-50 grayscale hover:opacity-100 hover:grayscale-0',
            )}
          >
            <Image
              src={FLAGS[locale]}
              alt={t(`locales.${locale}`)}
              className="h-3.5 w-5 rounded-xs object-cover"
            />
          </NextLink>
        );
      })}
    </nav>
  );
}
