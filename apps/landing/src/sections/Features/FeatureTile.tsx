import {
  Coins,
  Download,
  Globe,
  type LucideIcon,
  Package,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import type { ComponentType } from 'react';

import { cn } from '@bazaro/ui';

import { IconBadge } from '../../components';
import { delay, hoverLift, type Tone } from '../../utils';
import type { Feature } from './content';
import { CurrencyVisual } from './CurrencyVisual';
import { PurchasesVisual } from './PurchasesVisual';
import { StockVisual } from './StockVisual';
import { UrlVisual } from './UrlVisual';

type Tile = {
  icon: LucideIcon;
  tone: Tone;
  wide?: boolean;
  Visual?: ComponentType<{ start: number }>;
};

const tiles: Record<Feature['id'], Tile> = {
  storeLink: { icon: Globe, tone: 'info', wide: true, Visual: UrlVisual },
  payment: { icon: ShieldCheck, tone: 'success' },
  delivery: { icon: Download, tone: 'warning' },
  customers: { icon: UserRound, tone: 'danger', wide: true, Visual: PurchasesVisual },
  stock: { icon: Package, tone: 'primary', wide: true, Visual: StockVisual },
  currency: { icon: Coins, tone: 'success', Visual: CurrencyVisual },
};

const TIMING = {
  tiles: { start: 150, step: 100 },
  icon: 300,
  visual: 400,
};

export function FeatureTile({ feature, index }: { feature: Feature; index: number }) {
  const { icon, tone, wide, Visual } = tiles[feature.id];
  const start = TIMING.tiles.start + index * TIMING.tiles.step;
  const wideWithVisual = wide && Visual;

  return (
    <li
      className={cn(
        'flex flex-col justify-between gap-8 rounded-2xl border border-line bg-surface p-7 in-view:motion-safe:animate-fade-up',
        hoverLift,
        wide && 'lg:col-span-2',
        wideWithVisual && 'lg:flex-row lg:items-center',
      )}
      style={delay(start)}
    >
      <div className={wideWithVisual ? 'lg:max-w-[40%]' : 'max-w-xl'}>
        <IconBadge
          icon={icon}
          tone={tone}
          className="mb-5 in-view:motion-safe:animate-pop"
          style={delay(start + TIMING.icon)}
        />
        <h3 className="text-lg font-semibold tracking-tight">{feature.title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{feature.description}</p>
      </div>
      {Visual && (
        <div className={cn(wide && 'lg:w-[48%]')}>
          <Visual start={start + TIMING.visual} />
        </div>
      )}
    </li>
  );
}
