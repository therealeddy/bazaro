import express from 'express';

import { environment, setupErrorHandler } from '@bazaro/monitoring/node';
import { APP_NAME } from '@bazaro/shared';

import { detectLocale } from './i18n';

export const app = express();

app.use(detectLocale);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: `${APP_NAME} API` });
});

if (environment !== 'production') {
  app.get('/debug-sentry', () => {
    throw new Error('Sentry test error from the API');
  });
}

app.use((_req, res) => {
  res.status(404).json({ error: res.locals.t('errors.routeNotFound') });
});

setupErrorHandler(app);
