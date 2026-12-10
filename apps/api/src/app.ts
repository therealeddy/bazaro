import cookieParser from 'cookie-parser';
import express from 'express';

import { setupErrorHandler } from '@bazaro/monitoring/node';

import { detectLocale } from './i18n';
import { handleKnownErrors, handleRouteNotFound, handleUnexpectedError } from './middlewares';
import { routes } from './routes';

export const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(detectLocale);

app.use(routes);
app.use(handleRouteNotFound);

app.use(handleKnownErrors);
setupErrorHandler(app);
app.use(handleUnexpectedError);
