import type { LucideIcon } from 'lucide-react';
import type { CSSProperties } from 'react';

import { cn } from '@bazaro/ui';

const TONES = {
  accent: 'bg-accent/15 text-accent',
  sky: 'bg-sky/15 text-sky',
  green: 'bg-green/15 text-green',
  amber: 'bg-amber/15 text-amber',
  rose: 'bg-rose/15 text-rose',
} as const;

export type Tone = keyof typeof TONES;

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
      className={cn('grid size-11 shrink-0 place-items-center rounded-xl', TONES[tone], className)}
      style={style}
    >
      <Icon aria-hidden className="size-5" strokeWidth={2} />
    </span>
  );
}
