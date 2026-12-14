import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';

import { setupErrorHandler } from '@bazaro/monitoring/node';

import { env } from './config';
import { detectLocale } from './i18n';
import { handleKnownErrors, handleRouteNotFound, handleUnexpectedError } from './middlewares';
import { routes } from './routes';

export const app = express();

app.use(cors({ origin: env.DASHBOARD_URL, credentials: true }));
app.use(detectLocale);
app.use(express.json());
app.use(cookieParser());

app.use(routes);
app.use(handleRouteNotFound);

app.use(handleKnownErrors);
setupErrorHandler(app);
app.use(handleUnexpectedError);
