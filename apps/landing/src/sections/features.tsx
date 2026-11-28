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

import { IconBadge, SectionHeading, type Tone } from '../components';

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
  // Text inside the small UI previews next to some tiles.
  url: { store: 'sualoja', domain: '.usebazaro.com' },
  purchases: {
    title: 'Minhas compras',
    items: ['Ebook completo', 'Planilha pronta'],
    download: 'Baixar',
  },
  stock: { product: 'Key vitalícia', remaining: '7 restantes' },
} as const;

function UrlVisual() {
  return (
    <div className="flex w-fit items-center gap-2.5 rounded-full border border-line bg-bg px-5 py-3 text-muted">
      <Globe aria-hidden className="size-4 text-sky" />
      <span>
        <span className="font-semibold text-accent">{features.url.store}</span>
        {features.url.domain}
      </span>
    </div>
  );
}

function PurchasesVisual() {
  return (
    <div className="rounded-xl border border-line bg-bg p-4">
      <p className="text-sm font-semibold">{features.purchases.title}</p>
      <ul className="mt-3 flex flex-col gap-2 text-sm">
        {features.purchases.items.map((item) => (
          <li key={item} className="flex items-center justify-between gap-4">
            <span className="truncate text-muted">{item}</span>
            <span className="flex shrink-0 items-center gap-1 font-medium text-green">
              <Download aria-hidden className="size-3.5" />
              {features.purchases.download}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StockVisual() {
  return (
    <div className="rounded-xl border border-line bg-bg p-4">
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-semibold">{features.stock.product}</span>
        <span className="font-medium text-amber">{features.stock.remaining}</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-raised">
        <div className="h-full w-[65%] rounded-full bg-linear-to-r from-accent to-sky" />
      </div>
    </div>
  );
}

// Wide tiles take two columns; with 6 items this keeps the grid free of gaps.
const WIDE = new Set([0, 3, 4]);

// Some tiles get a small piece of UI next to the text.
const VISUALS: Record<number, ReactNode> = {
  0: <UrlVisual />,
  3: <PurchasesVisual />,
  4: <StockVisual />,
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
    <section id="recursos" className="scroll-mt-16 py-24">
      <Container>
        <SectionHeading title={features.title} />
        <ul className="mt-16 grid gap-4 lg:grid-cols-3">
          {features.items.map((feature, index) => {
            const visual = VISUALS[index];
            return (
              <li
                key={feature.title}
                className={cn(
                  'flex flex-col justify-between gap-8 rounded-2xl border border-line bg-surface p-7',
                  WIDE.has(index) && 'lg:col-span-2',
                  visual && 'lg:flex-row lg:items-center',
                )}
              >
                <div className={cn(visual ? 'lg:max-w-[40%]' : 'max-w-xl')}>
                  <IconBadge
                    icon={ICONS[index]?.icon ?? Package}
                    tone={ICONS[index]?.tone ?? 'accent'}
                    className="mb-5"
                  />
                  <h3 className="text-lg font-semibold tracking-tight">{feature.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{feature.description}</p>
                </div>
                {visual && <div className="lg:w-[48%]">{visual}</div>}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
