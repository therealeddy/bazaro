import type { ComponentProps } from 'react';

import { cn } from '../../../utils';

export type Requirement = {
  label: string;
  isMet: boolean;
};

export type RequirementListProps = ComponentProps<'ul'> & {
  requirements: Requirement[];
  metLabel: string;
  pendingLabel: string;
};

export function RequirementList({
  requirements,
  metLabel,
  pendingLabel,
  className,
  ...props
}: RequirementListProps) {
  return (
    <ul
      aria-live="polite"
      className={cn('grid grid-cols-2 gap-x-4 gap-y-2 text-xs', className)}
      {...props}
    >
      {requirements.map(({ label, isMet }) => (
        <li
          key={label}
          aria-atomic
          className={cn('flex items-center gap-2', isMet ? 'text-fg' : 'text-muted')}
        >
          {isMet ? <MetIcon /> : <PendingIcon />}
          <span className="sr-only">{isMet ? metLabel : pendingLabel}</span>
          <span className="min-w-0">{label}</span>
        </li>
      ))}
    </ul>
  );
}

function MetIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4 shrink-0 text-success motion-safe:animate-check-in"
      fill="none"
      aria-hidden
    >
      <circle cx="8" cy="8" r="7" fill="currentColor" />
      <path
        d="m5 8.25 2 2 4-4.5"
        stroke="var(--color-bg)"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PendingIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4 shrink-0 opacity-60" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
