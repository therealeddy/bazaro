import { Store, Upload, Wallet } from 'lucide-react';

import { Container } from '@bazaro/ui';

import { IconBadge, SectionHeading, type Tone } from '../components';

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

export function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-16 border-y border-line bg-surface py-24">
      <Container>
        <SectionHeading title={howItWorks.title} />
        <ol className="mt-16 grid gap-6 md:grid-cols-3">
          {howItWorks.steps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-5 rounded-2xl border border-line bg-bg p-7"
            >
              <div className="flex items-center justify-between">
                <IconBadge
                  icon={STEPS[index]?.icon ?? Store}
                  tone={STEPS[index]?.tone ?? 'accent'}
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
          ))}
        </ol>
      </Container>
    </section>
  );
}
