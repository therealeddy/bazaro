import { Building2, Check, type LucideIcon, Rocket, Sprout } from 'lucide-react';

import { Button, cn } from '@bazaro/ui';

import { IconBadge } from '../../components';
import { env } from '../../config';
import { delay, hoverLift, type Tone } from '../../utils';
import { content, type Plan } from './content';
import { Price } from './Price';

const planIcons: Record<Plan['id'], { icon: LucideIcon; tone: Tone }> = {
  free: { icon: Sprout, tone: 'success' },
  pro: { icon: Rocket, tone: 'primary' },
  business: { icon: Building2, tone: 'warning' },
};

const TIMING = {
  cards: { start: 150, step: 150 },
  icon: 300,
  price: 200,
  features: { start: 450, step: 80 },
};

export function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  const { icon, tone } = planIcons[plan.id];
  const start = TIMING.cards.start + index * TIMING.cards.step;

  return (
    <li
      className={cn('in-view:motion-safe:animate-fade-up', plan.highlighted && 'md:-mt-4')}
      style={delay(start)}
    >
      <div
        className={cn(
          'flex flex-col gap-6 rounded-2xl border bg-surface p-7',
          hoverLift,
          plan.highlighted
            ? 'border-primary shadow-2xl shadow-primary/15 ring-1 ring-primary hover:border-primary motion-safe:animate-float md:pb-11'
            : 'border-line',
        )}
      >
        <div className="flex flex-col gap-1.5">
          <div className="mb-3 flex items-start justify-between gap-2">
            <IconBadge
              icon={icon}
              tone={tone}
              className="in-view:motion-safe:animate-pop"
              style={delay(start + TIMING.icon)}
            />
            {plan.highlighted && (
              <span
                className="rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-fg in-view:motion-safe:animate-pop"
                style={delay(start + TIMING.icon)}
              >
                {content.highlightLabel}
              </span>
            )}
          </div>
          <h3 className="text-lg font-semibold">{plan.name}</h3>
          <p className="text-sm text-muted">{plan.description}</p>
        </div>

        <Price value={plan.price} start={start + TIMING.price} />

        <Button asChild variant={plan.highlighted ? 'primary' : 'outline'}>
          <a href={env.NEXT_PUBLIC_DASHBOARD_URL}>{plan.cta}</a>
        </Button>

        <ul className="flex flex-col gap-3 border-t border-line pt-6 text-sm">
          {plan.features.map((feature, featureIndex) => (
            <li
              key={feature}
              className="flex gap-2.5 in-view:motion-safe:animate-fade-left"
              style={delay(start + TIMING.features.start + featureIndex * TIMING.features.step)}
            >
              <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-success/15 text-success">
                <Check aria-hidden className="size-3" strokeWidth={3} />
              </span>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
