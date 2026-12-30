import { useState } from 'react';
import { useLocation } from 'react-router';

export function useLoggedLayout() {
  const { pathname } = useLocation();
  const [menuOpenedAt, setMenuOpenedAt] = useState<string | null>(null);

  return {
    isMenuOpen: menuOpenedAt === pathname,
    setIsMenuOpen: (open: boolean) => setMenuOpenedAt(open ? pathname : null),
  };
}
