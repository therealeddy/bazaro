import { Button, Container, Logo, ThemeToggle } from '@bazaro/ui';

import { env } from '../config/env';

const header = {
  cta: 'Criar minha loja',
  homeLabel: 'Bazaro, início',
  navLabel: 'Seções',
  themeToggleLabel: 'Alternar tema claro e escuro',
  nav: [
    { label: 'Como funciona', href: '#como-funciona' },
    { label: 'Recursos', href: '#recursos' },
    { label: 'Planos', href: '#planos' },
    { label: 'Dúvidas', href: '#duvidas' },
  ],
};

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-lg">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#" aria-label={header.homeLabel}>
          <Logo className="text-xl" />
        </a>

        <nav aria-label={header.navLabel} className="hidden items-center gap-1 md:flex">
          {header.nav.map((item) => (
            <Button key={item.href} asChild variant="ghost" size="sm">
              <a href={item.href}>{item.label}</a>
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle label={header.themeToggleLabel} />
          <Button asChild size="sm">
            <a href={env.NEXT_PUBLIC_DASHBOARD_URL}>{header.cta}</a>
          </Button>
        </div>
      </Container>
    </header>
  );
}
