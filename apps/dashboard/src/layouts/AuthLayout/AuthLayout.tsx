import type { ReactNode } from 'react';

import { Logo } from '@bazaro/ui';

import { PreferenceControls } from '../../components';
import { BrandPanel } from './components';

export { AuthFooter, AuthHeading, OauthLogin } from './components';

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="flex flex-col p-6 sm:p-10">
        <header className="flex h-9 items-center justify-between lg:justify-end">
          <Logo className="text-xl lg:hidden" translate="no" />
          <PreferenceControls />
        </header>
        <main className="flex flex-1 items-center py-8">
          <div className="mx-auto w-full max-w-md">{children}</div>
        </main>
      </div>
      <BrandPanel />
    </div>
  );
}
