'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

import { panel } from '../styles';

const STOCK = { levels: [7, 5, 3, 2, 8, 6], max: 10 };

const STEP_MS = 1800;

export function StockVisual() {
  const t = useTranslations('Features.stock');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(
      () => setIndex((current) => (current + 1) % STOCK.levels.length),
      STEP_MS,
    );
    return () => clearInterval(timer);
  }, []);

  const count = STOCK.levels[index] ?? STOCK.max;
  const label = t('remaining', { count });

  return (
    <div className={panel}>
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-semibold">{t('product')}</span>
        <span key={label} className="font-medium text-warning motion-safe:animate-pop">
          {label}
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-raised">
        <div
          className="h-full rounded-full bg-linear-to-r from-primary to-info transition-[width] duration-1000 ease-in-out"
          style={{ width: `${(count / STOCK.max) * 100}%` }}
        />
      </div>
    </div>
  );
}
