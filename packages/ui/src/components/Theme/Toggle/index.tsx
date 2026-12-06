'use client';

import type { ComponentProps } from 'react';

import { cn } from '../../../utils';

export type ThemeToggleProps = ComponentProps<'button'> & {
  label: string;
  storageKey?: string;
};

export function ThemeToggle({ label, storageKey, className, ...props }: ThemeToggleProps) {
  function toggle() {
    const root = document.documentElement;
    const nextTheme = root.dataset.theme === 'light' ? 'dark' : 'light';

    if (nextTheme === 'light') root.dataset.theme = 'light';
    else delete root.dataset.theme;

    if (storageKey) localStorage.setItem(storageKey, nextTheme);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className={cn(
        'grid size-9 cursor-pointer place-items-center rounded-lg text-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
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
