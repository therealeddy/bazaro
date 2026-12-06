import { Building2, Check, type LucideIcon, Rocket, Sprout } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Button, cn } from '@bazaro/ui';

import { IconBadge } from '../../../components';
import { env } from '../../../config';
import type { Messages } from '../../../i18n';
import { delay, hoverLift, type Tone } from '../../../utils';
import { Price } from './Price';

type PlanId = keyof Messages['Pricing']['plans'];
type PlanFeature = keyof Messages['Pricing']['features'];

type Plan = {
  price: number;
  icon: LucideIcon;
  tone: Tone;
  features: PlanFeature[];
  highlighted?: boolean;
};

export const PLANS: PlanId[] = ['free', 'pro', 'business'];

const plans: Record<PlanId, Plan> = {
  free: { price: 0, icon: Sprout, tone: 'success', features: ['upTo3Products'] },
  pro: {
    price: 49,
    icon: Rocket,
    tone: 'primary',
    features: ['everythingInFree', 'upTo30Products', 'stockPerProduct'],
    highlighted: true,
  },
  business: {
    price: 149,
    icon: Building2,
    tone: 'warning',
    features: ['everythingInPro', 'unlimitedProducts', 'realAndDollar'],
  },
};

const TIMING = {
  cards: { start: 150, step: 150 },
  icon: 300,
  price: 200,
  features: { start: 450, step: 80 },
};

export function PlanCard({ id, index }: { id: PlanId; index: number }) {
  const t = useTranslations('Pricing');
  const { price, icon, tone, features, highlighted } = plans[id];
  const start = TIMING.cards.start + index * TIMING.cards.step;

  return (
    <li
      className={cn('in-view:motion-safe:animate-fade-up', highlighted && 'md:-mt-4')}
      style={delay(start)}
    >
      <div
        className={cn(
          'flex flex-col gap-6 rounded-2xl border bg-surface p-7',
          hoverLift,
          highlighted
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
            {highlighted && (
              <span
                className="rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-fg in-view:motion-safe:animate-pop"
                style={delay(start + TIMING.icon)}
              >
                {t('highlightLabel')}
              </span>
            )}
          </div>
          <h3 className="text-lg font-semibold">{t(`plans.${id}.name`)}</h3>
          <p className="text-sm text-muted">{t(`plans.${id}.description`)}</p>
        </div>

        <Price value={price} start={start + TIMING.price} />

        <Button asChild variant={highlighted ? 'primary' : 'outline'}>
          <a href={env.NEXT_PUBLIC_DASHBOARD_URL}>{t(`plans.${id}.cta`)}</a>
        </Button>

        <ul className="flex flex-col gap-3 border-t border-line pt-6 text-sm">
          {features.map((feature, featureIndex) => (
            <li
              key={feature}
              className="flex gap-2.5 in-view:motion-safe:animate-fade-left"
              style={delay(start + TIMING.features.start + featureIndex * TIMING.features.step)}
            >
              <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-success/15 text-success">
                <Check aria-hidden className="size-3" strokeWidth={3} />
              </span>
              {t(`features.${feature}`)}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
