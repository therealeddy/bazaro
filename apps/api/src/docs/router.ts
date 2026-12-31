import { type RequestHandler, Router } from 'express';
import swaggerUi from 'swagger-ui-express';

import { environment } from '@bazaro/monitoring/node';

import { env } from '../config';
import { basicAuth } from '../middlewares';
import { openApiDocument } from './document';

const swaggerUiOptions = { swaggerOptions: { defaultModelsExpandDepth: -1 } };

const allowEveryone: RequestHandler = (_req, _res, next) => next();

function createDocsGuard() {
  if (environment === 'production') return null;
  if (environment === 'local') return allowEveryone;

  const { SWAGGER_USERNAME: username, SWAGGER_PASSWORD: password } = env;

  return username && password ? basicAuth({ username, password }) : null;
}

export const docsRouter = Router();

const docsGuard = createDocsGuard();

if (docsGuard) {
  docsRouter.use(docsGuard);
  docsRouter.get('/openapi.json', (req, res) => {
    if ('download' in req.query) {
      res.attachment('openapi.json');
    }

    res.json(openApiDocument);
  });
  docsRouter.use(swaggerUi.serve);
  docsRouter.get('/', swaggerUi.setup(openApiDocument, swaggerUiOptions));
}
