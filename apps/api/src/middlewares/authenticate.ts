import type { RequestHandler } from 'express';

import { AppError } from '../errors';
import { readSessionUserId } from '../modules/sessions/helpers';

export const authenticate: RequestHandler = async (req, res, next) => {
  const userId = await readSessionUserId(req);

  if (!userId) {
    throw new AppError(401, 'errors.unauthenticated');
  }

  res.locals.userId = userId;
  next();
};
