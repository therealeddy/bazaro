import {
  AppWindow,
  AudioLines,
  BookOpen,
  CircleCheck,
  LayoutTemplate,
  type LucideIcon,
  Package,
  Plus,
  Sheet,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react';

import { Button, cn, Container } from '@bazaro/ui';

import { AnimatedSection, type Tone, TypedText } from '../components';
import { env } from '../config/env';
import { delay, hoverLift } from '../utils';

const hero = {
  title: 'Venda o que você cria.',
  subtitle:
    'Monte sua loja em minutos e venda qualquer produto digital. Pagamentos, downloads e contas dos clientes ficam por nossa conta.',
  primaryCta: 'Criar minha loja',
  secondaryCta: 'Ver planos',
  perks: ['Comece grátis', 'Sem cartão de crédito'],
  products: [
    { title: 'Trapaça', type: 'Programa (.exe)', price: 'R$ 49,90', sales: '+12 vendas hoje' },
    { title: 'Ebook completo', type: 'Ebook', price: 'R$ 29,90', sales: '+8 vendas hoje' },
    { title: 'Pack de presets', type: 'Presets', price: 'US$ 15.00', sales: '+5 vendas hoje' },
    { title: 'Planilha pronta', type: 'Planilha', price: 'R$ 19,90', sales: '+21 vendas hoje' },
  ],
  ideas: {
    title: 'Ideias pra sua loja',
    items: ['Ebooks', 'Executáveis', 'Templates', 'Presets', 'Sons', 'Planilhas'],
    more: 'E muito mais',
  },
};

type Cover = { icon: LucideIcon; gradient: string };
type IdeaIcon = { icon: LucideIcon; tone: Tone };

const PRODUCT_COVERS: Cover[] = [
  { icon: AppWindow, gradient: 'from-[#5b8cff] to-[#1d3f8f]' },
  { icon: BookOpen, gradient: 'from-[#fbbf24] to-[#fb7185]' },
  { icon: SlidersHorizontal, gradient: 'from-[#fb7185] to-[#f97316]' },
  { icon: Sheet, gradient: 'from-[#34d399] to-[#0ea5e9]' },
];
const DEFAULT_COVER: Cover = { icon: Package, gradient: 'from-[#5b8cff] to-[#1d3f8f]' };

const IDEA_ICONS: IdeaIcon[] = [
  { icon: BookOpen, tone: 'sky' },
  { icon: AppWindow, tone: 'accent' },
  { icon: LayoutTemplate, tone: 'green' },
  { icon: SlidersHorizontal, tone: 'amber' },
  { icon: AudioLines, tone: 'rose' },
  { icon: Sheet, tone: 'green' },
];
const DEFAULT_IDEA_ICON: IdeaIcon = { icon: Package, tone: 'accent' };

const TONE_TEXT: Record<Tone, string> = {
  accent: 'text-accent',
  sky: 'text-sky',
  green: 'text-green',
  amber: 'text-amber',
  rose: 'text-rose',
};

const TIMING = {
  typing: { start: 150, step: 55 },
  subtitle: 120,
  actions: 240,
  perks: 360,
  products: { start: 300, step: 120 },
  sales: 450,
  float: 1500,
  ideas: { start: 850, step: 50 },
};

const chip = 'flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium';

function ProductCard({
  product,
  index,
}: {
  product: (typeof hero.products)[number];
  index: number;
}) {
  const { icon: Icon, gradient } = PRODUCT_COVERS[index] ?? DEFAULT_COVER;
  const start = TIMING.products.start + index * TIMING.products.step;

  return (
    <li
      className={cn(
        'in-view:motion-safe:animate-fade-left',
        index % 2 === 0 ? '-translate-x-3 lg:-translate-x-6' : 'translate-x-3 lg:translate-x-6',
      )}
      style={delay(start)}
    >
      <div
        className={cn(
          'flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-lg shadow-black/5 motion-safe:animate-float',
          hoverLift,
        )}
        style={delay(-index * TIMING.float)}
      >
        <span
          className={cn(
            'grid size-14 shrink-0 place-items-center rounded-xl bg-linear-to-br text-white',
            gradient,
          )}
        >
          <Icon className="size-6" strokeWidth={1.75} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{product.title}</p>
          <p className="text-sm text-muted">{product.type}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-bold tabular-nums">{product.price}</p>
          <p
            className="flex origin-right items-center justify-end gap-1 text-xs font-medium text-green in-view:motion-safe:animate-pop"
            style={delay(start + TIMING.sales)}
          >
            <TrendingUp className="size-3.5" />
            {product.sales}
          </p>
        </div>
      </div>
    </li>
  );
}

function Ideas() {
  const ideaDelay = (position: number) => delay(TIMING.ideas.start + position * TIMING.ideas.step);

  return (
    <div className="mt-20 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:gap-8">
      <p
        className="shrink-0 text-sm text-muted in-view:motion-safe:animate-fade-up"
        style={ideaDelay(0)}
      >
        {hero.ideas.title}
      </p>
      <ul className="flex flex-wrap gap-2">
        {hero.ideas.items.map((idea, index) => {
          const { icon: Icon, tone } = IDEA_ICONS[index] ?? DEFAULT_IDEA_ICON;
          return (
            <li
              key={idea}
              className={cn(
                chip,
                'border-line bg-surface in-view:motion-safe:animate-fade-up',
                hoverLift,
              )}
              style={ideaDelay(index + 1)}
            >
              <Icon aria-hidden className={cn('size-4', TONE_TEXT[tone])} />
              {idea}
            </li>
          );
        })}
        <li
          className={cn(
            chip,
            'border-dashed border-line text-muted in-view:motion-safe:animate-fade-up',
            hoverLift,
          )}
          style={ideaDelay(hero.ideas.items.length + 1)}
        >
          <Plus aria-hidden className="size-4" />
          {hero.ideas.more}
        </li>
      </ul>
    </div>
  );
}

export function Hero() {
  return (
    <AnimatedSection className="flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden">
      <Container className="py-16">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="flex flex-col items-start">
            <h1 className="text-5xl leading-[1.02] font-bold tracking-[-0.045em] text-balance sm:text-6xl lg:text-7xl">
              <span className="sr-only">{hero.title}</span>
              <TypedText text={hero.title} start={TIMING.typing.start} step={TIMING.typing.step} />
            </h1>
            <p
              className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted in-view:motion-safe:animate-fade-up"
              style={delay(TIMING.subtitle)}
            >
              {hero.subtitle}
            </p>
            <div
              className="mt-10 flex flex-col gap-3 in-view:motion-safe:animate-fade-up sm:flex-row"
              style={delay(TIMING.actions)}
            >
              <Button asChild size="lg">
                <a href={env.NEXT_PUBLIC_DASHBOARD_URL}>{hero.primaryCta}</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#planos">{hero.secondaryCta}</a>
              </Button>
            </div>
            <ul
              className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted in-view:motion-safe:animate-fade-up"
              style={delay(TIMING.perks)}
            >
              {hero.perks.map((perk) => (
                <li key={perk} className="flex items-center gap-2">
                  <CircleCheck aria-hidden className="size-4 text-green" />
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          <ul aria-hidden className="flex w-full flex-col gap-3">
            {hero.products.map((product, index) => (
              <ProductCard key={product.title} product={product} index={index} />
            ))}
          </ul>
        </div>

        <Ideas />
      </Container>
    </AnimatedSection>
  );
}
