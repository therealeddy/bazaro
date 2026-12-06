import { type LucideIcon, Store, Upload, Wallet } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { cn } from '@bazaro/ui';

import { IconBadge } from '../../../components';
import type { Messages } from '../../../i18n';
import { delay, hoverLift, type Tone } from '../../../utils';

type StepId = keyof Messages['HowItWorks']['steps'];

export const STEPS: StepId[] = ['createStore', 'addProducts', 'sell'];

const stepIcons: Record<StepId, { icon: LucideIcon; tone: Tone }> = {
  createStore: { icon: Store, tone: 'primary' },
  addProducts: { icon: Upload, tone: 'warning' },
  sell: { icon: Wallet, tone: 'success' },
};

const TIMING = {
  cards: { start: 150, step: 150 },
  icon: 300,
};

export function StepCard({ id, index }: { id: StepId; index: number }) {
  const t = useTranslations('HowItWorks');
  const { icon, tone } = stepIcons[id];
  const start = TIMING.cards.start + index * TIMING.cards.step;

  return (
    <li
      className={cn(
        'flex flex-col gap-5 rounded-2xl border border-line bg-bg p-7 in-view:motion-safe:animate-fade-up',
        hoverLift,
      )}
      style={delay(start)}
    >
      <div className="flex items-center justify-between">
        <IconBadge
          icon={icon}
          tone={tone}
          className="in-view:motion-safe:animate-pop"
          style={delay(start + TIMING.icon)}
        />
        <span className="text-sm font-semibold text-muted tabular-nums">
          {t('stepLabel', { number: index + 1 })}
        </span>
      </div>
      <div>
        <h3 className="text-xl font-semibold tracking-tight">{t(`steps.${id}.title`)}</h3>
        <p className="mt-2 leading-relaxed text-muted">{t(`steps.${id}.description`)}</p>
      </div>
    </li>
  );
}
