import type { RequestHandler } from 'express';

import { resolveLocale } from '@bazaro/shared';

import { getTranslator } from './translator';

export const detectLocale: RequestHandler = (req, res, next) => {
  const locale = resolveLocale(req.headers['accept-language']);

  res.locals.locale = locale;
  res.locals.t = getTranslator(locale);
  res.setHeader('Content-Language', locale);

  next();
};
