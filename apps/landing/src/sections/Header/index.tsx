import { useTranslations } from 'next-intl';

import { APP_NAME } from '@bazaro/shared';
import { Button, Container, Logo, ThemeToggle } from '@bazaro/ui';

import { LocaleSwitcher } from '../../components';
import { env } from '../../config';
import type { Messages } from '../../i18n';
import { storageKeys } from '../../utils';

const NAV: { id: keyof Messages['Header']['nav']; href: string }[] = [
  { id: 'howItWorks', href: '#como-funciona' },
  { id: 'features', href: '#recursos' },
  { id: 'pricing', href: '#planos' },
  { id: 'faq', href: '#duvidas' },
];

export function Header() {
  const t = useTranslations('Header');

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-lg">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#" aria-label={t('homeLabel', { appName: APP_NAME })}>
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
          <LocaleSwitcher />
          <ThemeToggle label={t('themeToggleLabel')} storageKey={storageKeys.theme} />
          <Button asChild size="sm">
            <a href={env.NEXT_PUBLIC_DASHBOARD_URL}>{t('cta')}</a>
          </Button>
        </div>
      </Container>
    </header>
  );
}
