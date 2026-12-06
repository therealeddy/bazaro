import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { initMonitoring, reactErrorHandler } from '@bazaro/monitoring/react';

import { App } from './App';
import { getSavedLocale, I18nProvider } from './i18n';

initMonitoring({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.VITE_SENTRY_ENVIRONMENT,
  release: import.meta.env.VITE_SENTRY_RELEASE,
});

createRoot(document.getElementById('root')!, {
  onUncaughtError: reactErrorHandler(),
}).render(
  <StrictMode>
    <I18nProvider locale={getSavedLocale()}>
      <App />
    </I18nProvider>
  </StrictMode>,
);
