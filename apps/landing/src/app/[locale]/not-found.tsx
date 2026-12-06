import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import { Button, Container, LogoMark } from '@bazaro/ui';

import { Link } from '../../i18n';

const NOT_FOUND_CODE = '404';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('NotFound');
  return { title: t('metaTitle') };
}

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <main className="grid min-h-dvh place-items-center">
      <Container className="flex max-w-xl flex-col items-center gap-5 text-center">
        <LogoMark className="size-16 text-primary" />
        <p className="text-7xl font-bold tracking-[-0.05em] tabular-nums">{NOT_FOUND_CODE}</p>
        <h1 className="text-2xl font-semibold tracking-tight">{t('title')}</h1>
        <p className="text-muted">{t('description')}</p>
        <Button asChild size="lg" className="mt-3">
          <Link href="/">{t('cta')}</Link>
        </Button>
      </Container>
    </main>
  );
}
