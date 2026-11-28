import { Button, Container, LogoMark } from '@bazaro/ui';

import { AnimatedSection } from '../components';
import { env } from '../config/env';
import { delay } from '../utils';

const finalCta = {
  title: 'Sua loja pode estar no ar ainda hoje.',
  note: 'Comece grátis. Sem cartão de crédito.',
  cta: 'Criar minha loja grátis',
};

// Animation timeline in ms: the panel, then title, note and button inside it.
const TIMING = {
  title: 150,
  note: 270,
  cta: 420,
};

export function FinalCta() {
  return (
    <AnimatedSection className="py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-accent px-8 py-16 text-accent-fg in-view:motion-safe:animate-fade-up sm:px-14 sm:py-20">
          {/* The watermark keeps drifting slowly behind the text. */}
          <LogoMark className="absolute -right-16 -bottom-24 hidden size-[26rem] rotate-12 text-accent-fg opacity-15 motion-safe:animate-drift lg:block [&_g]:stroke-accent" />
          <div className="relative flex max-w-xl flex-col items-start gap-6">
            <h2
              className="text-4xl leading-[1.08] font-bold tracking-[-0.035em] text-balance in-view:motion-safe:animate-fade-up sm:text-5xl"
              style={delay(TIMING.title)}
            >
              {finalCta.title}
            </h2>
            <p
              className="text-lg opacity-80 in-view:motion-safe:animate-fade-up"
              style={delay(TIMING.note)}
            >
              {finalCta.note}
            </p>
            <Button
              asChild
              size="lg"
              className="bg-accent-fg text-accent hover:brightness-95 in-view:motion-safe:animate-pop"
              style={delay(TIMING.cta)}
            >
              <a href={env.NEXT_PUBLIC_DASHBOARD_URL}>{finalCta.cta}</a>
            </Button>
          </div>
        </div>
      </Container>
    </AnimatedSection>
  );
}
