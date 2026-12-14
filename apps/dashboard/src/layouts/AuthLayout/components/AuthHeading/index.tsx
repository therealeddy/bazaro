export function AuthHeading({ title, description }: { title: string; description: string }) {
  return (
    <>
      <title>{`${title} · Bazaro`}</title>
      <h1 className="text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] text-balance">
        {title}
      </h1>
      <p className="mt-2 text-sm text-muted">{description}</p>
    </>
  );
}
