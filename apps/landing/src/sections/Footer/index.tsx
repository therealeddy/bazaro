import { useTranslations } from 'next-intl';

import { APP_NAME } from '@bazaro/shared';
import { Container, Logo } from '@bazaro/ui';

export function Footer() {
  const t = useTranslations('Footer');

  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-3 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Logo className="text-sm text-fg" />
          <span>{t('tagline')}</span>
        </div>
        <p>{t('copyright', { year: new Date().getFullYear(), appName: APP_NAME })}</p>
      </Container>
    </footer>
  );
}
