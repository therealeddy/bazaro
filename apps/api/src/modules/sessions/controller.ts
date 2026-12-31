import type { Request, Response } from 'express';

import { createSessionSchema } from '@bazaro/shared/modules';

import { validate } from '../../utils';
import { clearSessionCookies, readRefreshToken, setSessionCookies } from './helpers';
import { sessionsService } from './service';

export const sessionsController = {
  async create(req: Request, res: Response) {
    const input = validate('sessions', createSessionSchema, req.body);
    const { accessToken, refreshToken } = await sessionsService.create(input);

    setSessionCookies(res, accessToken, refreshToken);
    res.status(204).end();
  },

  async refresh(req: Request, res: Response) {
    const { accessToken, refreshToken } = await sessionsService.refresh(readRefreshToken(req));

    setSessionCookies(res, accessToken, refreshToken);
    res.status(204).end();
  },

  async delete(req: Request, res: Response) {
    await sessionsService.delete(readRefreshToken(req));

    clearSessionCookies(res);
    res.status(204).end();
  },
};
