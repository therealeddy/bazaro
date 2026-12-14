import { useLocale, useTranslations } from 'next-intl';

import { Button, Container, LocaleSwitcher, Logo, ThemeToggle } from '@bazaro/ui';

import { env } from '../../config';
import { getPathname, type Messages } from '../../i18n';
import { storageKeys } from '../../utils';

const NAV: { id: keyof Messages['Header']['nav']; href: string }[] = [
  { id: 'howItWorks', href: '#how-it-works' },
  { id: 'features', href: '#features' },
  { id: 'pricing', href: '#pricing' },
  { id: 'faq', href: '#faq' },
];

export function Header() {
  const t = useTranslations('Header');
  const localeSwitcher = useTranslations('LocaleSwitcher');
  const currentLocale = useLocale();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-lg">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#" aria-label={t('homeLabel')}>
          <Logo className="text-xl" />
        </a>

        <nav aria-label={t('navLabel')} className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Button key={item.id} asChild variant="ghost" size="sm">
              <a href={item.href}>{t(`nav.${item.id}`)}</a>
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher
            label={localeSwitcher('label')}
            selectedLocale={currentLocale}
            getLocaleLabel={(locale) => localeSwitcher(`locales.${locale}`)}
            getHref={(locale) => getPathname({ locale, href: '/' })}
          />
          <ThemeToggle label={t('themeToggleLabel')} storageKey={storageKeys.theme} />
          <Button asChild size="sm">
            <a href={env.NEXT_PUBLIC_DASHBOARD_URL}>{t('cta')}</a>
          </Button>
        </div>
      </Container>
    </header>
  );
}
