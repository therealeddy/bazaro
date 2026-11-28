import { Button, Container, LogoMark } from '@bazaro/ui';

import { env } from '../config/env';

const finalCta = {
  title: 'Sua loja pode estar no ar ainda hoje.',
  note: 'Comece grátis. Sem cartão de crédito.',
  cta: 'Criar minha loja grátis',
};

export function FinalCta() {
  return (
    <section className="py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-accent px-8 py-16 text-accent-fg sm:px-14 sm:py-20">
          <LogoMark className="absolute -right-16 -bottom-24 hidden size-[26rem] rotate-12 text-accent-fg opacity-15 lg:block [&_g]:stroke-accent" />
          <div className="relative flex max-w-xl flex-col items-start gap-6">
            <h2 className="text-4xl leading-[1.08] font-bold tracking-[-0.035em] text-balance sm:text-5xl">
              {finalCta.title}
            </h2>
            <p className="text-lg opacity-80">{finalCta.note}</p>
            <Button asChild size="lg" className="bg-accent-fg text-accent hover:brightness-95">
              <a href={env.NEXT_PUBLIC_DASHBOARD_URL}>{finalCta.cta}</a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
