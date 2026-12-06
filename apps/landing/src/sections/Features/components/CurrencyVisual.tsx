import { Coins } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { delay } from '../../../utils';
import { pill } from '../styles';

const SWAP_MS = 2500;

export function CurrencyVisual() {
  const t = useTranslations('Features.currency');

  return (
    <div className={pill}>
      <Coins aria-hidden className="size-4 text-success" />
      <span className="grid font-semibold tabular-nums">
        <span className="col-start-1 row-start-1 motion-safe:animate-swap">{t('real')}</span>
        <span
          className="col-start-1 row-start-1 motion-safe:animate-swap motion-reduce:hidden"
          style={delay(-SWAP_MS)}
        >
          {t('dollar')}
        </span>
      </span>
    </div>
  );
}
