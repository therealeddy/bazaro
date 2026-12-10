import type { Request, Response } from 'express';

import { setSessionCookies, validate } from '../../utils';
import { createSessionSchema } from './schemas';
import { sessionsService } from './service';

export const sessionsController = {
  async create(req: Request, res: Response) {
    const input = validate('sessions', createSessionSchema, req.body);
    const { accessToken, refreshToken } = await sessionsService.create(input);

    setSessionCookies(res, accessToken, refreshToken);
    res.status(204).end();
  },
};
