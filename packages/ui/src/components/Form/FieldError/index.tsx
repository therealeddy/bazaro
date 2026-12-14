import type { ComponentProps } from 'react';

import { cn } from '../../../utils';

export function FieldError({ className, children, ...props }: ComponentProps<'p'>) {
  if (!children) return null;

  return (
    <p role="alert" className={cn('text-xs text-danger', className)} {...props}>
      {children}
    </p>
  );
}
