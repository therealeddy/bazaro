import type { ReactNode } from 'react';

type SettingsPageProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function SettingsPage({ title, description, children }: SettingsPageProps) {
  return (
    <>
      <title>{`${title} · Bazaro`}</title>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h1>
        <p className="mt-1 text-sm text-muted">{description}</p>
        <div className="mt-8">{children}</div>
      </div>
    </>
  );
}
