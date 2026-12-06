import type { ComponentProps } from 'react';

import { cn } from '../../utils';

export type LogoMarkProps = ComponentProps<'svg'> & {
  cutoutColor?: string;
};

export function LogoMark({ cutoutColor = 'var(--color-bg)', ...props }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden {...props}>
      <rect x="4" y="4" width="40" height="40" rx="12" fill="currentColor" />
      <g
        transform="translate(2 1.5)"
        stroke={cutoutColor}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 10v20" />
        <path d="M11.5 24.5 17 30l5.5-5.5" />
        <path d="M21 20.5a7.5 7.5 0 1 1 0 12" />
      </g>
    </svg>
  );
}

export function Logo({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      className={cn('flex items-center gap-2 font-bold tracking-[-0.04em]', className)}
      {...props}
    >
      <LogoMark className="size-[1.3em] text-primary" />
      bazaro
    </span>
  );
}
