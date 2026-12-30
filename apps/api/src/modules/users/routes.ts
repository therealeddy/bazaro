import { Router } from 'express';

import { authenticate } from '../../middlewares';
import { usersController } from './controller';

export const usersRouter = Router();

usersRouter.post('/', usersController.create);
usersRouter.get('/me', authenticate, usersController.me);
usersRouter.patch('/me', authenticate, usersController.updateMe);
usersRouter.put('/me/password', authenticate, usersController.changePassword);
usersRouter.delete('/me', authenticate, usersController.deleteMe);
