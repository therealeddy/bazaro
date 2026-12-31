import type { RequestHandler } from 'express';

import { AppError } from '../errors';
import { getUserIdFromAccessToken, readAccessToken } from '../modules/sessions/helpers';

export const authenticate: RequestHandler = async (req, res, next) => {
  const accessToken = readAccessToken(req);
  const userId = accessToken ? await getUserIdFromAccessToken(accessToken) : null;

  if (!userId) {
    throw new AppError(401, 'errors.unauthenticated');
  }

  res.locals.userId = userId;
  next();
};
