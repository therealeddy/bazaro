import type { ReactNode } from 'react';

import { cn } from '../../../utils';
import { FieldError } from '../FieldError';
import { Label } from '../Label';

export type FormFieldProps = {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

export function getFieldDescriptionId(fieldId: string) {
  return `${fieldId}-description`;
}

export function FormField({ label, htmlFor, hint, error, className, children }: FormFieldProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint && !error && (
        <p id={getFieldDescriptionId(htmlFor)} className="text-sm text-muted">
          {hint}
        </p>
      )}
      <FieldError id={getFieldDescriptionId(htmlFor)}>{error}</FieldError>
    </div>
  );
}
