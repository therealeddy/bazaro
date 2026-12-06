import type { LucideIcon } from 'lucide-react';
import type { CSSProperties } from 'react';

import { cn } from '@bazaro/ui';

import { type Tone, tones } from '../../utils';

export function IconBadge({
  icon: Icon,
  tone,
  className,
  style,
}: {
  icon: LucideIcon;
  tone: Tone;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={cn(
        'grid size-11 shrink-0 place-items-center rounded-xl',
        tones[tone].badge,
        className,
      )}
      style={style}
    >
      <Icon aria-hidden className="size-5" strokeWidth={2} />
    </span>
  );
}
