import {
  Coins,
  Download,
  Globe,
  type LucideIcon,
  Package,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import type { ReactNode } from 'react';

import { cn, Container } from '@bazaro/ui';

import {
  AnimatedSection,
  IconBadge,
  SectionHeading,
  StockMeter,
  type Tone,
  TypedText,
} from '../components';
import { delay } from '../utils';

const features = {
  title: 'Tudo o que sua loja precisa, sem dor de cabeça',
  items: [
    {
      title: 'Link da sua loja',
      description: 'Sua loja ganha um link só dela, com o nome que você escolher.',
    },
    {
      title: 'Pagamento seguro',
      description:
        'O dinheiro das vendas cai direto na sua conta, com pagamento protegido do início ao fim.',
    },
    {
      title: 'Entrega automática',
      description: 'O download é liberado só pra quem comprou, logo depois do pagamento.',
    },
    {
      title: 'Clientes da sua loja',
      description: 'Quem compra cria conta na sua loja e encontra tudo o que já comprou.',
    },
    {
      title: 'Estoque opcional',
      description:
        'Quer uma edição limitada? Defina quantas unidades vender. Se não, venda à vontade.',
    },
    {
      title: 'Brasil e EUA',
      description: 'Venda em real ou em dólar, pra clientes dos dois países.',
    },
  ],
  url: { store: 'sualoja', domain: '.usebazaro.com' },
  purchases: {
    title: 'Minhas compras',
    items: ['Ebook completo', 'Planilha pronta'],
    download: 'Baixar',
  },
  stock: { product: 'Key vitalícia', remaining: (count: number) => `${count} restantes` },
  currency: { prices: ['R$ 49,90', 'US$ 9.90'] },
} as const;

const STOCK_STEPS = [7, 5, 3, 2, 8, 6];
const STOCK_MAX = 10;

const TIMING = {
  tiles: { start: 150, step: 100 },
  icon: 300,
  visual: 400,
  typing: 70,
  rows: 120,
  swap: 2500,
};

function UrlVisual({ start }: { start: number }) {
  return (
    <div className="flex w-fit items-center gap-2.5 rounded-full border border-line bg-bg px-5 py-3 text-muted">
      <Globe aria-hidden className="size-4 text-sky" />
      <span>
        <span className="font-semibold text-accent">
          <span className="sr-only">{features.url.store}</span>
          <TypedText text={features.url.store} start={start} step={TIMING.typing} />
        </span>
        {features.url.domain}
      </span>
    </div>
  );
}

// Purchases slide in one by one, then their download link pops.
function PurchasesVisual({ start }: { start: number }) {
  return (
    <div className="rounded-xl border border-line bg-bg p-4">
      <p className="text-sm font-semibold">{features.purchases.title}</p>
      <ul className="mt-3 flex flex-col gap-2 text-sm">
        {features.purchases.items.map((item, index) => (
          <li
            key={item}
            className="flex items-center justify-between gap-4 in-view:motion-safe:animate-fade-left"
            style={delay(start + index * TIMING.rows)}
          >
            <span className="truncate text-muted">{item}</span>
            <span
              className="flex shrink-0 items-center gap-1 font-medium text-green in-view:motion-safe:animate-pop"
              style={delay(start + index * TIMING.rows + TIMING.icon)}
            >
              <Download aria-hidden className="size-3.5" />

              {features.purchases.download}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// The stock bar keeps going down and back up, with the count following it.
function StockVisual() {
  return (
    <StockMeter
      title={features.stock.product}
      steps={STOCK_STEPS.map((count) => ({
        label: features.stock.remaining(count),
        percent: (count / STOCK_MAX) * 100,
      }))}
    />
  );
}

// The same product price keeps flipping between real and dollar.
function CurrencyVisual() {
  const [real, dollar] = features.currency.prices;
  return (
    <div className="flex w-fit items-center gap-2.5 rounded-full border border-line bg-bg px-5 py-3">
      <Coins aria-hidden className="size-4 text-green" />
      {/* Both prices share one grid cell and take turns; with reduced motion only the first shows. */}
      <span className="grid font-semibold tabular-nums">
        <span className="col-start-1 row-start-1 motion-safe:animate-swap">{real}</span>
        <span
          className="col-start-1 row-start-1 motion-safe:animate-swap motion-reduce:hidden"
          style={delay(-TIMING.swap)}
        >
          {dollar}
        </span>
      </span>
    </div>
  );
}

// Wide tiles take two columns; with 6 items this keeps the grid free of gaps.
const WIDE = new Set([0, 3, 4]);

// Some tiles get a small piece of UI next to the text.
const VISUALS: Record<number, (start: number) => ReactNode> = {
  0: (start) => <UrlVisual start={start} />,
  3: (start) => <PurchasesVisual start={start} />,
  4: () => <StockVisual />,
  5: () => <CurrencyVisual />,
};

// Same order as features.items.
const ICONS: { icon: LucideIcon; tone: Tone }[] = [
  { icon: Globe, tone: 'sky' },
  { icon: ShieldCheck, tone: 'green' },
  { icon: Download, tone: 'amber' },
  { icon: UserRound, tone: 'rose' },
  { icon: Package, tone: 'accent' },
  { icon: Coins, tone: 'green' },
];

export function Features() {
  return (
    <AnimatedSection id="recursos" className="scroll-mt-16 py-24">
      <Container>
        <SectionHeading title={features.title} className="in-view:motion-safe:animate-fade-up" />
        <ul className="mt-16 grid gap-4 lg:grid-cols-3">
          {features.items.map((feature, index) => {
            const visual = VISUALS[index];
            const start = TIMING.tiles.start + index * TIMING.tiles.step;
            return (
              <li
                key={feature.title}
                className={cn(
                  'flex flex-col justify-between gap-8 rounded-2xl border border-line bg-surface p-7 transition-[translate,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent/40 in-view:motion-safe:animate-fade-up',
                  WIDE.has(index) && 'lg:col-span-2',
                  // Only wide tiles have room for the preview beside the text.
                  visual && WIDE.has(index) && 'lg:flex-row lg:items-center',
                )}
                style={delay(start)}
              >
                <div className={cn(visual && WIDE.has(index) ? 'lg:max-w-[40%]' : 'max-w-xl')}>
                  <IconBadge
                    icon={ICONS[index]?.icon ?? Package}
                    tone={ICONS[index]?.tone ?? 'accent'}
                    className="mb-5 in-view:motion-safe:animate-pop"
                    style={delay(start + TIMING.icon)}
                  />
                  <h3 className="text-lg font-semibold tracking-tight">{feature.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{feature.description}</p>
                </div>
                {visual && (
                  <div className={cn(WIDE.has(index) && 'lg:w-[48%]')}>
                    {visual(start + TIMING.visual)}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </AnimatedSection>
  );
}
