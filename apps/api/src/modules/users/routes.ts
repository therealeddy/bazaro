import { Router } from 'express';

import { usersController } from './controller';

export const usersRouter = Router();

usersRouter.post('/', usersController.create);
