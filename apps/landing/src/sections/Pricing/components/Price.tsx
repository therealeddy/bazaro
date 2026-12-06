import { useLocale, useTranslations } from 'next-intl';

import { PRICE_CURRENCY } from '../../../config';

function formatPrice(locale: string, price: number) {
  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: PRICE_CURRENCY,
    maximumFractionDigits: 0,
  });
  const parts = formatter.formatToParts(price);
  const amountIndex = parts.findIndex((part) => part.type === 'integer');
  const join = (slice: Intl.NumberFormatPart[]) => slice.map((part) => part.value).join('');

  return {
    full: formatter.format(price),
    before: join(parts.slice(0, amountIndex)),
    after: join(parts.slice(amountIndex + 1)),
  };
}

function CountUp({ to, start }: { to: number; start: number }) {
  return <span className="count-up" style={{ '--to': Math.round(to), '--delay': `${start}ms` }} />;
}

export function Price({ value, start }: { value: number; start: number }) {
  const t = useTranslations('Pricing');
  const { full, before, after } = formatPrice(useLocale(), value);

  return (
    <p className="flex items-baseline gap-1">
      <span className="text-5xl font-bold tracking-[-0.04em] tabular-nums">
        <span className="sr-only">{full}</span>
        <span aria-hidden>
          {before}
          <CountUp to={value} start={start} />
          {after}
        </span>
      </span>
      <span className="text-muted">{t('perMonth')}</span>
    </p>
  );
}
