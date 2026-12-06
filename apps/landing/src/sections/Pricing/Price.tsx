import { locale } from '../../config';
import { content } from './content';

const currency = new Intl.NumberFormat(locale, {
  style: 'currency',
  currency: content.currency,
  maximumFractionDigits: 0,
});

function splitAroundAmount(price: number) {
  const parts = currency.formatToParts(price);
  const amountIndex = parts.findIndex((part) => part.type === 'integer');
  const join = (slice: Intl.NumberFormatPart[]) => slice.map((part) => part.value).join('');
  return { before: join(parts.slice(0, amountIndex)), after: join(parts.slice(amountIndex + 1)) };
}

function CountUp({ to, start }: { to: number; start: number }) {
  return <span className="count-up" style={{ '--to': Math.round(to), '--delay': `${start}ms` }} />;
}

export function Price({ value, start }: { value: number; start: number }) {
  const { before, after } = splitAroundAmount(value);

  return (
    <p className="flex items-baseline gap-1">
      <span className="text-5xl font-bold tracking-[-0.04em] tabular-nums">
        <span className="sr-only">{currency.format(value)}</span>
        <span aria-hidden>
          {before}
          <CountUp to={value} start={start} />
          {after}
        </span>
      </span>
      <span className="text-muted">{content.perMonth}</span>
    </p>
  );
}
