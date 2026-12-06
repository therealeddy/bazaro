import type { Metadata } from 'next';

import { Button, Container, LogoMark } from '@bazaro/ui';

const notFound = {
  metaTitle: 'Página não encontrada',
  code: '404',
  title: 'Essa página não existe',
  description: 'O link pode estar errado ou a página mudou de lugar.',
  cta: 'Voltar pro início',
};

export const metadata: Metadata = { title: notFound.metaTitle };

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center">
      <Container className="flex max-w-xl flex-col items-center gap-5 text-center">
        <LogoMark className="size-16 text-primary" />
        <p className="text-7xl font-bold tracking-[-0.05em] tabular-nums">{notFound.code}</p>
        <h1 className="text-2xl font-semibold tracking-tight">{notFound.title}</h1>
        <p className="text-muted">{notFound.description}</p>
        <Button asChild size="lg" className="mt-3">
          <a href="/">{notFound.cta}</a>
        </Button>
      </Container>
    </main>
  );
}
