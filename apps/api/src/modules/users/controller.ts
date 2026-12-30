import type { Request, Response } from 'express';

import { validate } from '../../utils';
import { createUserSchema } from './schemas';
import { usersService } from './service';

export const usersController = {
  async create(req: Request, res: Response) {
    const input = validate('users', createUserSchema, req.body);
    const user = await usersService.create(input);

    res.status(201).json(user);
  },

  async me(_req: Request, res: Response) {
    const user = await usersService.findProfile(res.locals.userId);

    res.json(user);
  },
};
