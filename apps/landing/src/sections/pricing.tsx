import { Building2, Check, Rocket, Sprout } from 'lucide-react';

import { Button, cn, Container } from '@bazaro/ui';

import { IconBadge, SectionHeading, type Tone } from '../components';
import { env } from '../config/env';
import { locale } from '../config/locale';

const pricing = {
  title: 'Um plano pra cada fase da sua loja',
  subtitle: 'Troque de plano quando quiser.',
  currency: 'BRL',
  perMonth: '/mês',
  plans: [
    {
      name: 'Grátis',
      price: 0,
      description: 'Pra testar a ideia e fazer as primeiras vendas.',
      features: ['Até 3 produtos'],
      cta: 'Começar grátis',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: 49,
      description: 'Pra quem já vende e quer crescer.',
      features: ['Tudo do Grátis', 'Até 30 produtos', 'Estoque por produto'],
      cta: 'Assinar o Pro',
      highlighted: true,
    },
    {
      name: 'Business',
      price: 149,
      description: 'Pra catálogos grandes e operação séria.',
      features: ['Tudo do Pro', 'Produtos ilimitados', 'Venda em real e dólar'],
      cta: 'Assinar o Business',
      highlighted: false,
    },
  ],
  highlightLabel: 'Mais escolhido',
  included: {
    title: 'Todos os planos incluem',
    items: ['Link da loja', 'Pagamento', 'Entrega automática', 'Conta dos clientes'],
  },
};

const PLAN_ICONS = [
  { icon: Sprout, tone: 'green' },
  { icon: Rocket, tone: 'accent' },
  { icon: Building2, tone: 'amber' },
] as const satisfies { icon: unknown; tone: Tone }[];

const currency = new Intl.NumberFormat(locale, {
  style: 'currency',
  currency: pricing.currency,
  maximumFractionDigits: 0,
});

export function Pricing() {
  return (
    <section id="planos" className="scroll-mt-16 py-24">
      <Container>
        <SectionHeading
          title={pricing.title}
          subtitle={pricing.subtitle}
          className="mx-auto text-center"
        />

        <ul className="mt-16 grid items-start gap-4 md:grid-cols-3">
          {pricing.plans.map((plan, index) => (
            <li
              key={plan.name}
              className={cn(
                'flex flex-col gap-6 rounded-2xl border p-7',
                plan.highlighted
                  ? 'border-accent bg-surface shadow-2xl shadow-accent/15 ring-1 ring-accent md:-mt-4 md:pb-11'
                  : 'border-line bg-surface',
              )}
            >
              <div className="flex flex-col gap-1.5">
                <div className="mb-3 flex items-start justify-between gap-2">
                  <IconBadge
                    icon={PLAN_ICONS[index]?.icon ?? Sprout}
                    tone={PLAN_ICONS[index]?.tone ?? 'accent'}
                  />
                  {plan.highlighted && (
                    <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-fg">
                      {pricing.highlightLabel}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                </div>
                <p className="text-sm text-muted">{plan.description}</p>
              </div>

              <p className="flex items-baseline gap-1">
                <span className="text-5xl font-bold tracking-[-0.04em] tabular-nums">
                  {currency.format(plan.price)}
                </span>
                <span className="text-muted">{pricing.perMonth}</span>
              </p>

              <Button asChild variant={plan.highlighted ? 'primary' : 'outline'}>
                <a href={env.NEXT_PUBLIC_DASHBOARD_URL}>{plan.cta}</a>
              </Button>

              <ul className="flex flex-col gap-3 border-t border-line pt-6 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5">
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-green/15 text-green">
                      <Check aria-hidden className="size-3" strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col items-center gap-4 text-sm">
          <p className="font-semibold">{pricing.included.title}</p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-muted">
            {pricing.included.items.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check aria-hidden className="size-4 text-green" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
