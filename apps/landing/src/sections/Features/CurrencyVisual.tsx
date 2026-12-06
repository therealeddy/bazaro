import { Coins } from 'lucide-react';

import { delay } from '../../utils';
import { content } from './content';
import { pill } from './styles';

const SWAP_MS = 2500;

export function CurrencyVisual() {
  const [real, dollar] = content.currency.prices;

  return (
    <div className={pill}>
      <Coins aria-hidden className="size-4 text-success" />
      <span className="grid font-semibold tabular-nums">
        <span className="col-start-1 row-start-1 motion-safe:animate-swap">{real}</span>
        <span
          className="col-start-1 row-start-1 motion-safe:animate-swap motion-reduce:hidden"
          style={delay(-SWAP_MS)}
        >
          {dollar}
        </span>
      </span>
    </div>
  );
}
