import { useLocale, useTranslations } from 'next-intl';

import { Button, Container, LocaleSwitcher, Logo, ThemeToggle } from '@bazaro/ui';

import { env } from '../../config';
import { getPathname, type Messages } from '../../i18n';
import { storageKeys } from '../../utils';

const HOME_PATH = '/';

const NAV: { id: keyof Messages['header']['nav']; hash: string }[] = [
  { id: 'howItWorks', hash: '#how-it-works' },
  { id: 'features', hash: '#features' },
  { id: 'pricing', hash: '#pricing' },
  { id: 'faq', hash: '#faq' },
];

export function Header({ path = HOME_PATH }: { path?: string }) {
  const t = useTranslations('header');
  const localeSwitcher = useTranslations('localeSwitcher');
  const currentLocale = useLocale();
  const homeHref =
    path === HOME_PATH ? '' : getPathname({ locale: currentLocale, href: HOME_PATH });

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-lg">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href={`${homeHref}#`} aria-label={t('homeLabel')}>
          <Logo className="text-xl" />
        </a>

        <nav aria-label={t('navLabel')} className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Button key={item.id} asChild variant="ghost" size="sm">
              <a href={`${homeHref}${item.hash}`}>{t(`nav.${item.id}`)}</a>
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher
            label={localeSwitcher('label')}
            selectedLocale={currentLocale}
            getLocaleLabel={(locale) => localeSwitcher(`locales.${locale}`)}
            getHref={(locale) => getPathname({ locale, href: path })}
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
