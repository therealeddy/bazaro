'use client';

import { type ReactNode, useId } from 'react';

import { cn } from '../../../utils';
import { FieldError } from '../FieldError';
import { Label } from '../Label';
import { FieldContext } from './context';

export type FormFieldProps = {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

export function FormField({ label, hint, error, className, children }: FormFieldProps) {
  const id = useId();
  const descriptionId = `${id}-description`;
  const hasDescription = Boolean(hint || error);

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label htmlFor={id}>{label}</Label>
      <FieldContext
        value={{
          id,
          'aria-invalid': Boolean(error),
          'aria-describedby': hasDescription ? descriptionId : undefined,
        }}
      >
        {children}
      </FieldContext>
      {hint && !error && (
        <p id={descriptionId} className="text-xs text-muted">
          {hint}
        </p>
      )}
      <FieldError id={descriptionId}>{error}</FieldError>
    </div>
  );
}
