'use client';

import type { ComponentProps } from 'react';

import { cn } from '../../utils/cn';

// The label comes from the app, so the ui package holds no copy and each app can translate it.
export function ThemeToggle({
  label,
  className,
  ...props
}: ComponentProps<'button'> & { label: string }) {
  function toggle() {
    const root = document.documentElement;
    if (root.dataset.theme === 'light') delete root.dataset.theme;
    else root.dataset.theme = 'light';
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className={cn(
        'grid size-9 cursor-pointer place-items-center rounded-lg text-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        className,
      )}
      {...props}
    >
      <svg viewBox="0 0 20 20" className="size-4.5" fill="none" aria-hidden>
        <circle cx="10" cy="10" r="7.25" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5Z" fill="currentColor" />
      </svg>
    </button>
  );
}
