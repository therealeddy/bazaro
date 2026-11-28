import type { CSSProperties } from 'react';

/**
 * Counts from 0 up to `to` (see .count-up in globals.css). Only the digits
 * animate, so currency signs and units go around it. It is visual only: give
 * the formatted value to screen readers next to it.
 */
export function CountUp({ to, start }: { to: number; start: number }) {
  return (
    <span
      aria-hidden
      className="count-up"
      style={{ '--to': Math.round(to), '--delay': `${start}ms` } as CSSProperties}
    />
  );
}
