import type { RequestHandler } from 'express';

export const handleRouteNotFound: RequestHandler = (_req, res) => {
  res.status(404).json({ error: res.locals.t('errors.routeNotFound') });
};
