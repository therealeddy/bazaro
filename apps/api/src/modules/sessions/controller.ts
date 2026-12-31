import type { Request, Response } from 'express';

import { createSessionSchema } from '@bazaro/shared/modules';

import { clearSessionCookies, cookieNames, setSessionCookies, validate } from '../../utils';
import { sessionsService } from './service';

function getRefreshToken(req: Request): string | undefined {
  return req.cookies[cookieNames.refreshToken];
}

export const sessionsController = {
  async create(req: Request, res: Response) {
    const input = validate('sessions', createSessionSchema, req.body);
    const { accessToken, refreshToken } = await sessionsService.create(input);

    setSessionCookies(res, accessToken, refreshToken);
    res.status(204).end();
  },

  async refresh(req: Request, res: Response) {
    const { accessToken, refreshToken } = await sessionsService.refresh(getRefreshToken(req));

    setSessionCookies(res, accessToken, refreshToken);
    res.status(204).end();
  },

  async delete(req: Request, res: Response) {
    await sessionsService.delete(getRefreshToken(req));

    clearSessionCookies(res);
    res.status(204).end();
  },
};
