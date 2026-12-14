import './styles/globals.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { initMonitoring, reactErrorHandler } from '@bazaro/monitoring/react';
import { applySavedTheme } from '@bazaro/ui';

import { App } from './App';
import { I18nProvider } from './i18n';
import { storageKeys } from './utils';

initMonitoring({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.VITE_SENTRY_ENVIRONMENT,
  release: import.meta.env.VITE_SENTRY_RELEASE,
});

applySavedTheme(storageKeys.theme);

createRoot(document.getElementById('root')!, {
  onCaughtError: reactErrorHandler(),
  onUncaughtError: reactErrorHandler(),
}).render(
  <StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </StrictMode>,
);
