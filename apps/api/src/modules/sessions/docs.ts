import type { ZodOpenApiPathsObject } from 'zod-openapi';

import { createSessionSchema } from '@bazaro/shared/modules';

import { emptyResponse, errorResponse, jsonRequestBody } from '../../docs/helpers';

const tags = ['Sessions'];

export const sessionsPaths: ZodOpenApiPathsObject = {
  '/sessions': {
    post: {
      tags,
      summary: 'Entra na conta',
      description:
        'Entra com o e-mail ou o nickname e a senha. A sessão fica em dois cookies HttpOnly: `access_token` (15 minutos) e `refresh_token` (30 dias, mandado só pra `/sessions`).',
      requestBody: jsonRequestBody(createSessionSchema, {
        login: 'jane_doe',
        password: 'Password123!',
      }),
      responses: {
        204: emptyResponse('Entrou. Os cookies de sessão foram criados.'),
        400: errorResponse('Alguns campos são inválidos. O `fields` diz quais e por quê.'),
        401: errorResponse('O login ou a senha está errado.'),
      },
    },
    delete: {
      tags,
      summary: 'Sai da conta',
      description: 'Encerra a sessão do cookie `refresh_token` e limpa os cookies de sessão.',
      responses: {
        204: emptyResponse('Saiu da conta.'),
      },
    },
  },
  '/sessions/refresh': {
    post: {
      tags,
      summary: 'Renova a sessão',
      description:
        'Troca o cookie `refresh_token` por cookies de sessão novos. Cada refresh token só vale uma vez.',
      responses: {
        204: emptyResponse('A sessão foi renovada e os cookies foram trocados.'),
        401: errorResponse('O refresh token não veio, expirou ou já foi usado.'),
      },
    },
  },
};
