import type { RequestHandler } from 'express';

import { AppError } from '../errors';
import { cookieNames, getUserIdFromAccessToken } from '../utils';

export const authenticate: RequestHandler = async (req, res, next) => {
  const accessToken: string | undefined = req.cookies[cookieNames.accessToken];
  const userId = accessToken ? await getUserIdFromAccessToken(accessToken) : null;

  if (!userId) {
    throw new AppError(401, 'errors.unauthenticated');
  }

  res.locals.userId = userId;
  next();
};
