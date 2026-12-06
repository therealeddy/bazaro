import { Globe } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { cn } from '@bazaro/ui';

import { TypedText } from '../../../components';
import { pill } from '../styles';

const STORE_DOMAIN = '.usebazaro.com';

const TYPING_STEP = 70;

export function UrlVisual({ start }: { start: number }) {
  const t = useTranslations('Features');
  const storeName = t('storeName');

  return (
    <div className={cn(pill, 'text-muted')}>
      <Globe aria-hidden className="size-4 text-info" />
      <span>
        <span className="font-semibold text-primary">
          <span className="sr-only">{storeName}</span>
          <TypedText text={storeName} start={start} step={TYPING_STEP} />
        </span>
        {STORE_DOMAIN}
      </span>
    </div>
  );
}
