import { Router } from 'express';

import { environment } from '@bazaro/monitoring/node';

import { docsRouter } from './docs';
import { oauthRouter, sessionsRouter, usersRouter } from './modules';

export const routes = Router();

routes.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Bazaro API' });
});

routes.use('/users', usersRouter);
routes.use('/sessions', sessionsRouter);
routes.use('/auth', oauthRouter);
routes.use('/swagger', docsRouter);

if (environment !== 'production') {
  routes.get('/debug-sentry', () => {
    throw new Error('Sentry test error from the API');
  });
}
