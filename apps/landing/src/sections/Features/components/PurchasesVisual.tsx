import { Download } from 'lucide-react';
import { useTranslations } from 'next-intl';

import type { Messages } from '../../../i18n';
import { delay } from '../../../utils';
import { panel } from '../styles';

const PURCHASES: (keyof Messages['Features']['purchases']['items'])[] = ['ebook', 'spreadsheet'];

const TIMING = {
  rows: 120,
  download: 300,
};

export function PurchasesVisual({ start }: { start: number }) {
  const t = useTranslations('Features.purchases');

  return (
    <div className={panel}>
      <p className="text-sm font-semibold">{t('title')}</p>
      <ul className="mt-3 flex flex-col gap-2 text-sm">
        {PURCHASES.map((id, index) => {
          const rowStart = start + index * TIMING.rows;
          return (
            <li
              key={id}
              className="flex items-center justify-between gap-4 in-view:motion-safe:animate-fade-left"
              style={delay(rowStart)}
            >
              <span className="truncate text-muted">{t(`items.${id}`)}</span>
              <span
                className="flex shrink-0 items-center gap-1 font-medium text-success in-view:motion-safe:animate-pop"
                style={delay(rowStart + TIMING.download)}
              >
                <Download aria-hidden className="size-3.5" />
                {t('download')}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
