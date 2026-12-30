import { type ReactNode, useId } from 'react';

import { cn } from '@bazaro/ui';

type AccountSectionProps = {
  title: string;
  description: string;
  isDanger?: boolean;
  children: ReactNode;
};

export function AccountSection({
  title,
  description,
  isDanger = false,
  children,
}: AccountSectionProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="grid gap-5 border-t border-line py-8 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-12"
    >
      <div>
        <h2 id={headingId} className={cn('font-semibold', isDanger && 'text-danger')}>
          {title}
        </h2>
        <p className="mt-1 text-sm text-pretty text-muted">{description}</p>
      </div>
      <div className="max-w-xl min-w-0">{children}</div>
    </section>
  );
}
