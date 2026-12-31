import { z } from 'zod';
import { createDocument, type ZodOpenApiPathsObject } from 'zod-openapi';

import { apiErrorResponseSchema } from '@bazaro/shared/errors';
import { userSchema } from '@bazaro/shared/modules';

import { env } from '../config';
import { oauthPaths, sessionsPaths, usersPaths } from '../modules';
import { sessionCookieNames } from '../modules/sessions/helpers';
import { jsonResponse, SESSION_SECURITY_SCHEME } from './helpers';

const healthSchema = z.object({ status: z.literal('ok'), service: z.string() });

const systemPaths: ZodOpenApiPathsObject = {
  '/health': {
    get: {
      tags: ['System'],
      responses: {
        200: jsonResponse('A API está no ar.', healthSchema, {
          status: 'ok',
          service: 'Bazaro API',
        }),
      },
    },
  },
};

export const openApiDocument = createDocument({
  openapi: '3.1.0',
  info: {
    title: 'Bazaro API',
    version: '1.0.0',
    description:
      'API do Bazaro. A sessão fica em cookies HttpOnly criados pelo `POST /sessions`, e o navegador manda eles sozinho. As mensagens seguem o header `Accept-Language` (`pt-BR` ou `en-US`; português quando não vem).\n\n[Baixar openapi.json](openapi.json?download)',
  },
  servers: [{ url: env.API_URL }],
  tags: [
    { name: 'System' },
    { name: 'Users', description: 'Cadastro e conta do usuário logado.' },
    { name: 'Sessions', description: 'Login, renovação da sessão e logout.' },
    { name: 'Google', description: 'Login com o Google e vínculo de uma conta Google.' },
  ],
  components: {
    schemas: { User: userSchema, ApiError: apiErrorResponseSchema },
    securitySchemes: {
      [SESSION_SECURITY_SCHEME]: {
        type: 'apiKey',
        in: 'cookie',
        name: sessionCookieNames.accessToken,
        description: 'Criado pelo `POST /sessions` e renovado pelo `POST /sessions/refresh`.',
      },
    },
  },
  paths: { ...systemPaths, ...usersPaths, ...sessionsPaths, ...oauthPaths },
});
