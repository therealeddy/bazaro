import { useTranslations } from 'next-intl';

import { Button, Container, LogoMark } from '@bazaro/ui';

import { AnimatedSection, SectionHeading } from '../../components';
import { env } from '../../config';
import { delay } from '../../utils';

const TIMING = {
  title: 150,
  note: 270,
  cta: 420,
};

export function FinalCta() {
  const t = useTranslations('FinalCta');

  return (
    <AnimatedSection className="py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-primary-fg in-view:motion-safe:animate-fade-up sm:px-14 sm:py-20">
          <LogoMark
            cutoutColor="var(--color-primary)"
            className="absolute -right-16 -bottom-24 hidden size-[26rem] rotate-12 text-primary-fg opacity-15 motion-safe:animate-drift lg:block"
          />
          <div className="relative flex max-w-xl flex-col items-start gap-6">
            <SectionHeading
              title={t('title')}
              className="in-view:motion-safe:animate-fade-up"
              style={delay(TIMING.title)}
            />
            <p
              className="text-lg opacity-80 in-view:motion-safe:animate-fade-up"
              style={delay(TIMING.note)}
            >
              {t('note')}
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary-fg text-primary hover:brightness-95 in-view:motion-safe:animate-pop"
              style={delay(TIMING.cta)}
            >
              <a href={env.NEXT_PUBLIC_DASHBOARD_URL}>{t('cta')}</a>
            </Button>
          </div>
        </div>
      </Container>
    </AnimatedSection>
  );
}
