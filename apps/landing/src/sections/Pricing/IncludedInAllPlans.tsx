import { Check } from 'lucide-react';

import { delay } from '../../utils';
import { content } from './content';

const TIMING = { start: 700, step: 60 };

const includedDelay = (position: number) => delay(TIMING.start + position * TIMING.step);

export function IncludedInAllPlans() {
  const { title, items } = content.included;

  return (
    <div className="mt-12 flex flex-col items-center gap-4 text-sm">
      <p className="font-semibold in-view:motion-safe:animate-fade-up" style={includedDelay(0)}>
        {title}
      </p>
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-muted">
        {items.map((item, index) => (
          <li
            key={item}
            className="flex items-center gap-2 in-view:motion-safe:animate-fade-up"
            style={includedDelay(index + 1)}
          >
            <Check aria-hidden className="size-4 text-success" strokeWidth={2.5} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
