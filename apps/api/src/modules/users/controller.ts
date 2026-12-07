import type { Request, Response } from 'express';

import { createUserSchema } from './schemas';
import { usersService } from './service';

export const usersController = {
  async create(req: Request, res: Response) {
    const input = createUserSchema.parse(req.body);
    const user = await usersService.create(input);

    res.status(201).json(user);
  },
};
