import type { CSSProperties } from 'react';

export function TypedText({ text, start, step }: { text: string; start: number; step: number }) {
  return (
    <span aria-hidden>
      {Array.from(text).map((char, index) => (
        <span
          key={index}
          className="typing-char"
          style={{ '--delay': `${start + index * step}ms`, '--step': `${step}ms` } as CSSProperties}
        >
          {char}
        </span>
      ))}
    </span>
  );
}
