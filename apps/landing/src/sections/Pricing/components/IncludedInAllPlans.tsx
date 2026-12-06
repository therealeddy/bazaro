import { Check } from 'lucide-react';
import { useTranslations } from 'next-intl';

import type { Messages } from '../../../i18n';
import { delay } from '../../../utils';

const INCLUDED: (keyof Messages['Pricing']['included']['items'])[] = [
  'storeLink',
  'payment',
  'delivery',
  'customerAccounts',
];

const TIMING = { start: 700, step: 60 };

const includedDelay = (position: number) => delay(TIMING.start + position * TIMING.step);

export function IncludedInAllPlans() {
  const t = useTranslations('Pricing.included');

  return (
    <div className="mt-12 flex flex-col items-center gap-4 text-sm">
      <p className="font-semibold in-view:motion-safe:animate-fade-up" style={includedDelay(0)}>
        {t('title')}
      </p>
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-muted">
        {INCLUDED.map((id, index) => (
          <li
            key={id}
            className="flex items-center gap-2 in-view:motion-safe:animate-fade-up"
            style={includedDelay(index + 1)}
          >
            <Check aria-hidden className="size-4 text-success" strokeWidth={2.5} />
            {t(`items.${id}`)}
          </li>
        ))}
      </ul>
    </div>
  );
}
