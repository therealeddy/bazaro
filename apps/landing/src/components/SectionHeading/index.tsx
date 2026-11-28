import type { CSSProperties } from 'react';

import { cn } from '@bazaro/ui';

export function SectionHeading({
  title,
  subtitle,
  className,
  style,
}: {
  title: string;
  subtitle?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cn('max-w-2xl', className)} style={style}>
      <h2 className="text-4xl leading-[1.08] font-bold tracking-[-0.035em] text-balance sm:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-lg text-muted">{subtitle}</p>}
    </div>
  );
}
