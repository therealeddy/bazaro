import type { VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import type { ComponentProps } from 'react';

import { cn } from '../../utils';
import { Spinner } from '../Spinner';
import { buttonVariants } from './styles';

export { buttonVariants };

export type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> &
  ({ asChild?: false; isLoading?: boolean } | { asChild: true; isLoading?: never });

export function Button({
  className,
  variant,
  size,
  asChild = false,
  isLoading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot.Root : 'button';

  return (
    <Component
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || isLoading || undefined}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {isLoading ? <LoadingContent>{children}</LoadingContent> : children}
    </Component>
  );
}

function LoadingContent({ children }: Pick<ButtonProps, 'children'>) {
  return (
    <span className="relative inline-flex items-center justify-center">
      <span className="inline-flex items-center gap-2 opacity-0">{children}</span>
      <Spinner className="absolute" />
    </span>
  );
}
