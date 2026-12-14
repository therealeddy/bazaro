import { useTranslations } from 'use-intl';

import { cn, Logo, LogoMark } from '@bazaro/ui';

const backgroundMarks = [
  'size-[34rem] -right-24 -bottom-28 rotate-12 opacity-10',
  'size-44 -top-10 right-[18%] -rotate-12 opacity-[0.07] [animation-delay:-4s]',
  'size-24 top-[30%] right-10 rotate-[24deg] opacity-[0.08] [animation-delay:-9s]',
  'size-32 bottom-10 left-[22%] -rotate-[18deg] opacity-[0.06] [animation-delay:-6s]',
  'size-16 top-[18%] left-[40%] rotate-6 opacity-[0.09] [animation-delay:-2s]',
];

export function BrandPanel() {
  const t = useTranslations('brandPanel');

  return (
    <aside className="relative hidden overflow-hidden border-r border-line bg-surface p-10 lg:order-first lg:flex lg:flex-col">
      {backgroundMarks.map((className) => (
        <LogoMark
          key={className}
          cutoutColor="var(--color-surface)"
          className={cn('absolute text-primary motion-safe:animate-drift', className)}
        />
      ))}

      <div className="relative flex h-9 items-center">
        <Logo className="text-xl" translate="no" />
      </div>

      <div className="relative my-auto max-w-lg pb-9">
        <p className="text-5xl leading-[1.05] font-semibold tracking-[-0.035em] text-balance xl:text-6xl">
          {t('slogan')}
        </p>
        <p className="mt-5 max-w-md text-lg text-pretty text-muted">{t('description')}</p>
      </div>
    </aside>
  );
}
