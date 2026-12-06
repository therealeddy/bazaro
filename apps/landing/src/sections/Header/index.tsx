import { Button, Container, Logo, ThemeToggle } from '@bazaro/ui';

import { env, themeStorageKey } from '../../config';
import { content } from './content';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-lg">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#" aria-label={content.homeLabel}>
          <Logo className="text-xl" />
        </a>

        <nav aria-label={content.navLabel} className="hidden items-center gap-1 md:flex">
          {content.nav.map((item) => (
            <Button key={item.href} asChild variant="ghost" size="sm">
              <a href={item.href}>{item.label}</a>
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle label={content.themeToggleLabel} storageKey={themeStorageKey} />
          <Button asChild size="sm">
            <a href={env.NEXT_PUBLIC_DASHBOARD_URL}>{content.cta}</a>
          </Button>
        </div>
      </Container>
    </header>
  );
}
