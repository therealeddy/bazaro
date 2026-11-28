import { cn } from '@bazaro/ui';

export function SectionHeading({
  title,
  subtitle,
  className,
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <h2 className="text-4xl leading-[1.08] font-bold tracking-[-0.035em] text-balance sm:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-lg text-muted">{subtitle}</p>}
    </div>
  );
}
