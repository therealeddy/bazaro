import { Router } from 'express';

import { sessionsController } from './controller';

export const sessionsRouter = Router();

sessionsRouter.post('/', sessionsController.create);
sessionsRouter.post('/refresh', sessionsController.refresh);
sessionsRouter.delete('/', sessionsController.delete);
