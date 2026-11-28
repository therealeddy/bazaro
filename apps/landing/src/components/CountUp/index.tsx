import type { CSSProperties } from 'react';

export function CountUp({ to, start }: { to: number; start: number }) {
  return (
    <span
      aria-hidden
      className="count-up"
      style={{ '--to': Math.round(to), '--delay': `${start}ms` } as CSSProperties}
    />
  );
}
