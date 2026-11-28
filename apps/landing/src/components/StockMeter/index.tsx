'use client';

import { useEffect, useState } from 'react';

type Step = { label: string; percent: number };

const STEP_MS = 1800;

/**
 * A stock bar that keeps going down (sales) and back up (restock), with the
 * label following it. Labels arrive ready from the server, so the copy stays in
 * the section. With reduced motion it just shows the first step.
 */
export function StockMeter({ title, steps }: { title: string; steps: Step[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setIndex((current) => (current + 1) % steps.length), STEP_MS);
    return () => clearInterval(timer);
  }, [steps.length]);

  const step = steps[index] ?? steps[0];
  if (!step) return null;

  return (
    <div className="rounded-xl border border-line bg-bg p-4">
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-semibold">{title}</span>
        <span key={step.label} className="font-medium text-amber motion-safe:animate-pop">
          {step.label}
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-raised">
        <div
          className="h-full rounded-full bg-linear-to-r from-accent to-sky transition-[width] duration-1000 ease-in-out"
          style={{ width: `${step.percent}%` }}
        />
      </div>
    </div>
  );
}
