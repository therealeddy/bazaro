import { type LucideIcon, Store, Upload, Wallet } from 'lucide-react';

import { cn } from '@bazaro/ui';

import { IconBadge } from '../../components';
import { delay, hoverLift, type Tone } from '../../utils';
import { content, type Step } from './content';

const stepIcons: Record<Step['id'], { icon: LucideIcon; tone: Tone }> = {
  createStore: { icon: Store, tone: 'primary' },
  addProducts: { icon: Upload, tone: 'warning' },
  sell: { icon: Wallet, tone: 'success' },
};

const TIMING = {
  cards: { start: 150, step: 150 },
  icon: 300,
};

export function StepCard({ step, index }: { step: Step; index: number }) {
  const { icon, tone } = stepIcons[step.id];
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
          {content.stepLabel(index + 1)}
        </span>
      </div>
      <div>
        <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{step.description}</p>
      </div>
    </li>
  );
}
