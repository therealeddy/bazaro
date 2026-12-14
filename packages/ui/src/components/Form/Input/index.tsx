'use client';

import { type ComponentProps, useState } from 'react';

import { cn } from '../../../utils';
import { useFieldControlProps } from '../Field/context';
import { VisibilityToggle } from './components';

const inputClassName =
  'h-11 w-full min-w-0 rounded-lg border border-line bg-surface px-3.5 text-sm text-fg placeholder:text-muted/70 hover:border-muted/50 focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/25 focus-visible:outline-none aria-invalid:border-danger aria-invalid:focus-visible:ring-danger/25 disabled:cursor-not-allowed disabled:opacity-50';

type VisibilityLabels =
  | { isPassword?: false; showLabel?: never; hideLabel?: never }
  | { isPassword: true; showLabel: string; hideLabel: string };

export type InputProps = ComponentProps<'input'> & VisibilityLabels;

export function Input({ isPassword, showLabel, hideLabel, className, ...props }: InputProps) {
  const fieldProps = useFieldControlProps();
  const [isVisible, setIsVisible] = useState(false);

  if (!isPassword)
    return <input className={cn(inputClassName, className)} {...fieldProps} {...props} />;

  return (
    <div className="relative">
      <input
        {...fieldProps}
        {...props}
        type={isVisible ? 'text' : 'password'}
        className={cn(inputClassName, 'pr-11', className)}
      />
      <VisibilityToggle
        isVisible={isVisible}
        label={isVisible ? hideLabel : showLabel}
        onToggle={() => setIsVisible((visible) => !visible)}
      />
    </div>
  );
}
