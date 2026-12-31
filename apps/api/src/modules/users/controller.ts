import type { Request, Response } from 'express';

import {
  changePasswordSchema,
  createUserSchema,
  updateProfileSchema,
} from '@bazaro/shared/modules';

import { validate } from '../../utils';
import { clearSessionCookies, setSessionCookies } from '../sessions/helpers';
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

  async updateMe(req: Request, res: Response) {
    const input = validate('users', updateProfileSchema, req.body);
    const user = await usersService.updateProfile(res.locals.userId, input);

    res.json(user);
  },

  async changePassword(req: Request, res: Response) {
    const input = validate('users', changePasswordSchema, req.body);
    const { accessToken, refreshToken } = await usersService.changePassword(
      res.locals.userId,
      input,
    );

    setSessionCookies(res, accessToken, refreshToken);
    res.status(204).end();
  },

  async deleteMe(_req: Request, res: Response) {
    await usersService.delete(res.locals.userId);

    clearSessionCookies(res);
    res.status(204).end();
  },
};
