import { Globe } from 'lucide-react';

import { cn } from '@bazaro/ui';

import { TypedText } from '../../components';
import { content } from './content';
import { pill } from './styles';

const TYPING_STEP = 70;

export function UrlVisual({ start }: { start: number }) {
  const { store, domain } = content.url;

  return (
    <div className={cn(pill, 'text-muted')}>
      <Globe aria-hidden className="size-4 text-info" />
      <span>
        <span className="font-semibold text-primary">
          <span className="sr-only">{store}</span>
          <TypedText text={store} start={start} step={TYPING_STEP} />
        </span>
        {domain}
      </span>
    </div>
  );
}
