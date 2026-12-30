import type { ComponentProps } from 'react';

import { cn } from '../../utils';

export function Divider({ className, children, ...props }: ComponentProps<'div'>) {
  return (
    <div
      role="separator"
      className={cn('flex items-center gap-3 text-xs text-muted', className)}
      {...props}
    >
      <span aria-hidden className="h-px flex-1 bg-line" />
      {children}
      <span aria-hidden className="h-px flex-1 bg-line" />
    </div>
  );
}
