import { Container, Logo } from '@bazaro/ui';

const footer = {
  tagline: 'Feito pra quem cria.',
  copyright: (year: number) => `© ${year} Bazaro`,
};

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-3 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Logo className="text-sm text-fg" />
          <span>{footer.tagline}</span>
        </div>
        <p>{footer.copyright(new Date().getFullYear())}</p>
      </Container>
    </footer>
  );
}
