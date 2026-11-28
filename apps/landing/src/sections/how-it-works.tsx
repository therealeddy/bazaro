import { Store, Upload, Wallet } from 'lucide-react';

import { Container } from '@bazaro/ui';

import { AnimatedSection, IconBadge, SectionHeading, type Tone } from '../components';
import { delay } from '../utils';

const howItWorks = {
  title: 'Do zero às primeiras vendas em três passos',
  stepLabel: (number: number) => `Passo ${number}`,
  steps: [
    {
      title: 'Crie sua loja',
      description: 'Escolha um nome e sua loja fica pronta na hora.',
    },
    {
      title: 'Cadastre seus produtos',
      description: 'Suba os arquivos, defina o preço e ajuste o resto do seu jeito.',
    },
    {
      title: 'Venda e receba',
      description:
        'O cliente paga, recebe o acesso na mesma hora e o dinheiro cai direto na sua conta.',
    },
  ],
};

const STEPS = [
  { icon: Store, tone: 'accent' },
  { icon: Upload, tone: 'amber' },
  { icon: Wallet, tone: 'green' },
] as const satisfies { icon: unknown; tone: Tone }[];

// Animation timeline in ms: the heading, then one card per step, each icon popping in after its card.
const TIMING = {
  steps: { start: 150, step: 150 },
  icon: 300,
};

export function HowItWorks() {
  return (
    <AnimatedSection
      id="como-funciona"
      className="scroll-mt-16 border-y border-line bg-surface py-24"
    >
      <Container>
        <SectionHeading title={howItWorks.title} className="in-view:motion-safe:animate-fade-up" />
        <ol className="mt-16 grid gap-6 md:grid-cols-3">
          {howItWorks.steps.map((step, index) => {
            const start = TIMING.steps.start + index * TIMING.steps.step;
            return (
              <li
                key={step.title}
                className="flex flex-col gap-5 rounded-2xl border border-line bg-bg p-7 transition-[translate,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent/40 in-view:motion-safe:animate-fade-up"
                style={delay(start)}
              >
                <div className="flex items-center justify-between">
                  <IconBadge
                    icon={STEPS[index]?.icon ?? Store}
                    tone={STEPS[index]?.tone ?? 'accent'}
                    className="in-view:motion-safe:animate-pop"
                    style={delay(start + TIMING.icon)}
                  />
                  <span className="text-sm font-semibold text-muted tabular-nums">
                    {howItWorks.stepLabel(index + 1)}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </AnimatedSection>
  );
}
