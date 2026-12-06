import { CircleCheck } from 'lucide-react';

import { Button, Container } from '@bazaro/ui';

import { AnimatedSection, TypedText } from '../../components';
import { env } from '../../config';
import { delay } from '../../utils';
import { content } from './content';
import { Ideas } from './Ideas';
import { ProductCard } from './ProductCard';

const TIMING = {
  typing: { start: 150, step: 55 },
  subtitle: 120,
  actions: 240,
  perks: 360,
};

export function Hero() {
  return (
    <AnimatedSection className="flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden">
      <Container className="py-16">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="flex flex-col items-start">
            <h1 className="text-5xl leading-[1.02] font-bold tracking-[-0.045em] text-balance sm:text-6xl lg:text-7xl">
              <span className="sr-only">{content.title}</span>
              <TypedText
                text={content.title}
                start={TIMING.typing.start}
                step={TIMING.typing.step}
              />
            </h1>
            <p
              className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted in-view:motion-safe:animate-fade-up"
              style={delay(TIMING.subtitle)}
            >
              {content.subtitle}
            </p>
            <div
              className="mt-10 flex flex-col gap-3 in-view:motion-safe:animate-fade-up sm:flex-row"
              style={delay(TIMING.actions)}
            >
              <Button asChild size="lg">
                <a href={env.NEXT_PUBLIC_DASHBOARD_URL}>{content.primaryCta}</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#planos">{content.secondaryCta}</a>
              </Button>
            </div>
            <ul
              className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted in-view:motion-safe:animate-fade-up"
              style={delay(TIMING.perks)}
            >
              {content.perks.map((perk) => (
                <li key={perk} className="flex items-center gap-2">
                  <CircleCheck aria-hidden className="size-4 text-success" />
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          <ul aria-hidden className="flex w-full flex-col gap-3">
            {content.products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </ul>
        </div>

        <Ideas />
      </Container>
    </AnimatedSection>
  );
}
