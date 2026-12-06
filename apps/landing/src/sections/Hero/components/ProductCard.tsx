import {
  AppWindow,
  BookOpen,
  type LucideIcon,
  Sheet,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react';
import { useTranslations } from 'next-intl';

import { cn } from '@bazaro/ui';

import type { Messages } from '../../../i18n';
import { delay, hoverLift } from '../../../utils';

type ProductId = keyof Messages['Hero']['products'];

export const PRODUCTS: ProductId[] = ['program', 'ebook', 'presets', 'spreadsheet'];

const covers: Record<ProductId, { icon: LucideIcon; gradient: string }> = {
  program: { icon: AppWindow, gradient: 'from-[#5b8cff] to-[#1d3f8f]' },
  ebook: { icon: BookOpen, gradient: 'from-[#fbbf24] to-[#fb7185]' },
  presets: { icon: SlidersHorizontal, gradient: 'from-[#fb7185] to-[#f97316]' },
  spreadsheet: { icon: Sheet, gradient: 'from-[#34d399] to-[#0ea5e9]' },
};

const TIMING = {
  cards: { start: 300, step: 120 },
  sales: 450,
  float: 1500,
};

export function ProductCard({ id, index }: { id: ProductId; index: number }) {
  const t = useTranslations('Hero.products');
  const { icon: Icon, gradient } = covers[id];
  const start = TIMING.cards.start + index * TIMING.cards.step;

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
          'flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-lg shadow-[#000]/5 motion-safe:animate-float',
          hoverLift,
        )}
        style={delay(-index * TIMING.float)}
      >
        <span
          className={cn(
            'grid size-14 shrink-0 place-items-center rounded-xl bg-linear-to-br text-[#fff]',
            gradient,
          )}
        >
          <Icon className="size-6" strokeWidth={1.75} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{t(`${id}.title`)}</p>
          <p className="text-sm text-muted">{t(`${id}.type`)}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-bold tabular-nums">{t(`${id}.price`)}</p>
          <p
            className="flex origin-right items-center justify-end gap-1 text-xs font-medium text-success in-view:motion-safe:animate-pop"
            style={delay(start + TIMING.sales)}
          >
            <TrendingUp className="size-3.5" />
            {t(`${id}.sales`)}
          </p>
        </div>
      </div>
    </li>
  );
}
