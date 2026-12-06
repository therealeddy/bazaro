import { CircleCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Button, Container } from '@bazaro/ui';

import { AnimatedSection, TypedText } from '../../components';
import { env } from '../../config';
import type { Messages } from '../../i18n';
import { delay } from '../../utils';
import { Ideas } from './Ideas';
import { ProductCard, PRODUCTS } from './ProductCard';

const PERKS: (keyof Messages['Hero']['perks'])[] = ['freeStart', 'noCard'];

const TIMING = {
  typing: { start: 150, step: 55 },
  subtitle: 120,
  actions: 240,
  perks: 360,
};

export function Hero() {
  const t = useTranslations('Hero');
  const site = useTranslations('Site');
  const title = t('title');

  return (
    <AnimatedSection className="flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden">
      <Container className="py-16">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="flex flex-col items-start">
            <h1 className="text-5xl leading-[1.02] font-bold tracking-[-0.045em] text-balance sm:text-6xl lg:text-7xl">
              <span className="sr-only">{title}</span>
              <TypedText text={title} start={TIMING.typing.start} step={TIMING.typing.step} />
            </h1>
            <p
              className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted in-view:motion-safe:animate-fade-up"
              style={delay(TIMING.subtitle)}
            >
              {site('description')}
            </p>
            <div
              className="mt-10 flex flex-col gap-3 in-view:motion-safe:animate-fade-up sm:flex-row"
              style={delay(TIMING.actions)}
            >
              <Button asChild size="lg">
                <a href={env.NEXT_PUBLIC_DASHBOARD_URL}>{t('primaryCta')}</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#planos">{t('secondaryCta')}</a>
              </Button>
            </div>
            <ul
              className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted in-view:motion-safe:animate-fade-up"
              style={delay(TIMING.perks)}
            >
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-center gap-2">
                  <CircleCheck aria-hidden className="size-4 text-success" />
                  {t(`perks.${perk}`)}
                </li>
              ))}
            </ul>
          </div>

          <ul aria-hidden className="flex w-full flex-col gap-3">
            {PRODUCTS.map((id, index) => (
              <ProductCard key={id} id={id} index={index} />
            ))}
          </ul>
        </div>

        <Ideas />
      </Container>
    </AnimatedSection>
  );
}
