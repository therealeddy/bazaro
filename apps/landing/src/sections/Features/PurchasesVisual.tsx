import { Download } from 'lucide-react';

import { delay } from '../../utils';
import { content } from './content';
import { panel } from './styles';

const TIMING = {
  rows: 120,
  download: 300,
};

export function PurchasesVisual({ start }: { start: number }) {
  const { title, items, download } = content.purchases;

  return (
    <div className={panel}>
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-3 flex flex-col gap-2 text-sm">
        {items.map((item, index) => {
          const rowStart = start + index * TIMING.rows;
          return (
            <li
              key={item}
              className="flex items-center justify-between gap-4 in-view:motion-safe:animate-fade-left"
              style={delay(rowStart)}
            >
              <span className="truncate text-muted">{item}</span>
              <span
                className="flex shrink-0 items-center gap-1 font-medium text-success in-view:motion-safe:animate-pop"
                style={delay(rowStart + TIMING.download)}
              >
                <Download aria-hidden className="size-3.5" />
                {download}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
