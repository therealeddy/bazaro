import { render } from '@testing-library/react';
import { vi } from 'vitest';

export async function renderApp(path: string) {
  window.history.pushState({}, '', path);
  vi.resetModules();

  const [{ App }, { I18nProvider }] = await Promise.all([
    import('../../src/App'),
    import('../../src/i18n'),
  ]);

  return render(
    <I18nProvider>
      <App />
    </I18nProvider>,
  );
}
