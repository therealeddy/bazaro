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
import { delay } from '../utils';

const hero = {
  title: 'Venda o que você cria.',
  subtitle:
    'Monte sua loja em minutos e venda qualquer produto digital. Pagamentos, downloads e contas dos clientes ficam por nossa conta.',
  primaryCta: 'Criar minha loja',
  secondaryCta: 'Ver planos',
  perks: ['Comece grátis', 'Sem cartão de crédito'],
};

const heroProducts = [
  { title: 'Trapaça', type: 'Programa (.exe)', price: 'R$ 49,90', sales: '+12 vendas hoje' },
  { title: 'Ebook completo', type: 'Ebook', price: 'R$ 29,90', sales: '+8 vendas hoje' },
  { title: 'Pack de presets', type: 'Presets', price: 'US$ 15.00', sales: '+5 vendas hoje' },
  { title: 'Planilha pronta', type: 'Planilha', price: 'R$ 19,90', sales: '+21 vendas hoje' },
];

const COVERS: { icon: LucideIcon; gradient: string }[] = [
  { icon: AppWindow, gradient: 'from-[#5b8cff] to-[#1d3f8f]' },
  { icon: BookOpen, gradient: 'from-[#fbbf24] to-[#fb7185]' },
  { icon: SlidersHorizontal, gradient: 'from-[#fb7185] to-[#f97316]' },
  { icon: Sheet, gradient: 'from-[#34d399] to-[#0ea5e9]' },
];
const DEFAULT_COVER = COVERS[0] ?? { icon: BookOpen, gradient: 'from-[#5b8cff] to-[#1d3f8f]' };

const productTypes = {
  title: 'Ideias pra sua loja',
  items: ['Ebooks', 'Executáveis', 'Templates', 'Presets', 'Sons', 'Planilhas'],
  more: 'E muito mais',
};

const TYPE_ICONS: { icon: LucideIcon; tone: Tone }[] = [
  { icon: BookOpen, tone: 'sky' },
  { icon: AppWindow, tone: 'accent' },
  { icon: LayoutTemplate, tone: 'green' },
  { icon: SlidersHorizontal, tone: 'amber' },
  { icon: AudioLines, tone: 'rose' },
  { icon: Sheet, tone: 'green' },
];

const DEFAULT_TYPE_ICON: { icon: LucideIcon; tone: Tone } = { icon: Package, tone: 'accent' };

const TONE_TEXT: Record<Tone, string> = {
  accent: 'text-accent',
  sky: 'text-sky',
  green: 'text-green',
  amber: 'text-amber',
  rose: 'text-rose',
};

const TIMING = {
  typing: { start: 150, step: 55 },
  products: { start: 300, step: 120 },
  types: { start: 850, step: 50 },
  floatOffset: 1500,
};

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
              style={delay(120)}
            >
              {hero.subtitle}
            </p>

            <div
              className="mt-10 flex flex-col gap-3 in-view:motion-safe:animate-fade-up sm:flex-row"
              style={delay(240)}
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
              style={delay(360)}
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
            {heroProducts.map((product, index) => {
              const { icon: Icon, gradient } = COVERS[index] ?? DEFAULT_COVER;
              const start = TIMING.products.start + index * TIMING.products.step;
              return (
                <li
                  key={product.title}
                  className={cn(
                    'in-view:motion-safe:animate-fade-left',
                    index % 2 === 0
                      ? '-translate-x-3 lg:-translate-x-6'
                      : 'translate-x-3 lg:translate-x-6',
                  )}
                  style={delay(start)}
                >
                  <div
                    className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-lg shadow-black/5 transition-[translate,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent/40 motion-safe:animate-float"
                    style={delay(-index * TIMING.floatOffset)}
                  >
                    <span
                      className={`grid size-14 shrink-0 place-items-center rounded-xl bg-linear-to-br text-white ${gradient}`}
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
                        style={delay(start + 450)}
                      >
                        <TrendingUp className="size-3.5" />
                        {product.sales}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:gap-8">
          <p
            className="shrink-0 text-sm text-muted in-view:motion-safe:animate-fade-up"
            style={delay(TIMING.types.start)}
          >
            {productTypes.title}
          </p>
          <ul className="flex flex-wrap gap-2">
            {productTypes.items.map((type, index) => {
              const { icon: Icon, tone } = TYPE_ICONS[index] ?? DEFAULT_TYPE_ICON;
              return (
                <li
                  key={type}
                  className="flex items-center gap-2 rounded-full border border-line transition-[translate,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent/40 bg-surface px-3.5 py-1.5 text-sm font-medium in-view:motion-safe:animate-fade-up"
                  style={delay(TIMING.types.start + (index + 1) * TIMING.types.step)}
                >
                  <Icon aria-hidden className={`size-4 ${TONE_TEXT[tone]}`} />
                  {type}
                </li>
              );
            })}
            <li
              className="flex items-center gap-2 rounded-full border border-dashed border-line transition-[translate,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent/40 px-3.5 py-1.5 text-sm font-medium text-muted in-view:motion-safe:animate-fade-up"
              style={delay(
                TIMING.types.start + (productTypes.items.length + 1) * TIMING.types.step,
              )}
            >
              <Plus aria-hidden className="size-4" />
              {productTypes.more}
            </li>
          </ul>
        </div>
      </Container>
    </AnimatedSection>
  );
}
