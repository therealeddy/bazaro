import express from 'express';

import { environment, setupErrorHandler } from '@bazaro/monitoring/node';

import { detectLocale } from './i18n';
import { handleKnownErrors, handleUnexpectedError } from './middlewares';
import { usersRouter } from './modules';

export const app = express();

app.use(express.json());
app.use(detectLocale);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Bazaro API' });
});

app.use('/users', usersRouter);

if (environment !== 'production') {
  app.get('/debug-sentry', () => {
    throw new Error('Sentry test error from the API');
  });
}

app.use((_req, res) => {
  res.status(404).json({ error: res.locals.t('errors.routeNotFound') });
});

app.use(handleKnownErrors);
setupErrorHandler(app);
app.use(handleUnexpectedError);
