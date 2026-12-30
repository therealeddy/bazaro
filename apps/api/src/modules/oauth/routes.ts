import { Router } from 'express';

import { authenticate } from '../../middlewares';
import { oauthController } from './controller';

export const oauthRouter = Router();

oauthRouter.get('/google', oauthController.logInWithGoogle);
oauthRouter.get('/google/link', authenticate, oauthController.linkGoogle);
oauthRouter.get('/google/callback', oauthController.handleGoogleCallback);
oauthRouter.delete('/google', authenticate, oauthController.unlinkGoogle);
