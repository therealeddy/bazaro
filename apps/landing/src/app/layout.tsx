import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { env } from '../config';

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
