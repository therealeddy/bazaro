import { Building2, Check, Rocket, Sprout } from 'lucide-react';

import { Button, cn, Container } from '@bazaro/ui';

import { AnimatedSection, CountUp, IconBadge, SectionHeading, type Tone } from '../components';
import { env } from '../config/env';
import { locale } from '../config/locale';
import { delay } from '../utils';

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

// What the locale puts before and after the digits ("R$ " in pt-BR), so only the number counts up.
function priceAround(price: number) {
  const parts = currency.formatToParts(price);
  const digits = parts.findIndex((part) => part.type === 'integer');
  const join = (slice: Intl.NumberFormatPart[]) => slice.map((part) => part.value).join('');
  return { before: join(parts.slice(0, digits)), after: join(parts.slice(digits + 1)) };
}

// Animation timeline in ms: heading, then the plans left to right; inside each
// plan the icon and badge pop and the feature list slides in line by line.
const TIMING = {
  plans: { start: 150, step: 150 },
  icon: 300,
  price: 200,
  features: { start: 450, step: 80 },
  included: { start: 700, step: 60 },
};

export function Pricing() {
  return (
    <AnimatedSection id="planos" className="scroll-mt-16 py-24">
      <Container>
        <SectionHeading
          title={pricing.title}
          subtitle={pricing.subtitle}
          className="mx-auto text-center in-view:motion-safe:animate-fade-up"
        />

        <ul className="mt-16 grid items-start gap-4 md:grid-cols-3">
          {pricing.plans.map((plan, index) => {
            const start = TIMING.plans.start + index * TIMING.plans.step;
            return (
              // The entrance runs on the <li>, so the card inside is free to float.
              <li
                key={plan.name}
                className={cn(
                  'in-view:motion-safe:animate-fade-up',
                  plan.highlighted && 'md:-mt-4',
                )}
                style={delay(start)}
              >
                <div
                  className={cn(
                    'flex flex-col gap-6 rounded-2xl border p-7 transition-[translate,border-color] duration-300 hover:-translate-y-0.5',
                    plan.highlighted
                      ? 'border-accent bg-surface shadow-2xl shadow-accent/15 ring-1 ring-accent motion-safe:animate-float md:pb-11'
                      : 'border-line bg-surface hover:border-accent/40',
                  )}
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="mb-3 flex items-start justify-between gap-2">
                      <IconBadge
                        icon={PLAN_ICONS[index]?.icon ?? Sprout}
                        tone={PLAN_ICONS[index]?.tone ?? 'accent'}
                        className="in-view:motion-safe:animate-pop"
                        style={delay(start + TIMING.icon)}
                      />
                      {plan.highlighted && (
                        <span
                          className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-fg in-view:motion-safe:animate-pop"
                          style={delay(start + TIMING.icon)}
                        >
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
                      <span className="sr-only">{currency.format(plan.price)}</span>
                      <span aria-hidden>
                        {priceAround(plan.price).before}
                        <CountUp to={plan.price} start={start + TIMING.price} />
                        {priceAround(plan.price).after}
                      </span>
                    </span>
                    <span className="text-muted">{pricing.perMonth}</span>
                  </p>

                  <Button asChild variant={plan.highlighted ? 'primary' : 'outline'}>
                    <a href={env.NEXT_PUBLIC_DASHBOARD_URL}>{plan.cta}</a>
                  </Button>

                  <ul className="flex flex-col gap-3 border-t border-line pt-6 text-sm">
                    {plan.features.map((feature, featureIndex) => (
                      <li
                        key={feature}
                        className="flex gap-2.5 in-view:motion-safe:animate-fade-left"
                        style={delay(
                          start + TIMING.features.start + featureIndex * TIMING.features.step,
                        )}
                      >
                        <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-green/15 text-green">
                          <Check aria-hidden className="size-3" strokeWidth={3} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex flex-col items-center gap-4 text-sm">
          <p
            className="font-semibold in-view:motion-safe:animate-fade-up"
            style={delay(TIMING.included.start)}
          >
            {pricing.included.title}
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-muted">
            {pricing.included.items.map((item, index) => (
              <li
                key={item}
                className="flex items-center gap-2 in-view:motion-safe:animate-fade-up"
                style={delay(TIMING.included.start + (index + 1) * TIMING.included.step)}
              >
                <Check aria-hidden className="size-4 text-green" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </AnimatedSection>
  );
}
