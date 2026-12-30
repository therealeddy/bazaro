import { Router } from 'express';

import { oauthController } from './controller';

export const oauthRouter = Router();

oauthRouter.get('/google', oauthController.redirectToGoogle);
oauthRouter.get('/google/callback', oauthController.handleGoogleCallback);
