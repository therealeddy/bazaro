import type { ZodOpenApiPathsObject } from 'zod-openapi';

import {
  emptyResponse,
  errorResponse,
  redirectResponse,
  requiresSession,
  unauthenticatedResponse,
} from '../../docs/helpers';

const tags = ['Google'];

const openInTheBrowser =
  'Abra no navegador, não com `fetch`: o fluxo passa pelo Google e volta pra aplicação.';

export const oauthPaths: ZodOpenApiPathsObject = {
  '/auth/google': {
    get: {
      tags,
      summary: 'Entra com o Google',
      description: `Começa o login com o Google. ${openInTheBrowser} Um usuário novo ganha uma conta; um e-mail que já tem conta é vinculado a ela.`,
      responses: {
        302: redirectResponse('Redireciona pra tela de login do Google.'),
      },
    },
    delete: {
      tags,
      summary: 'Desconecta o Google',
      description:
        'Remove a conta Google do usuário. Só funciona pra quem tem senha, pra ele continuar conseguindo entrar.',
      security: requiresSession,
      responses: {
        204: emptyResponse('O Google foi desconectado.'),
        400: errorResponse('O usuário ainda não tem senha.'),
        401: unauthenticatedResponse,
      },
    },
  },
  '/auth/google/link': {
    get: {
      tags,
      summary: 'Conecta o Google',
      description: `Começa a vincular uma conta Google ao usuário logado. ${openInTheBrowser}`,
      security: requiresSession,
      responses: {
        302: redirectResponse('Redireciona pra tela de login do Google.'),
        401: unauthenticatedResponse,
      },
    },
  },
  '/auth/google/callback': {
    get: {
      tags,
      summary: 'Retorno do Google',
      description:
        'Pra onde o Google manda o navegador de volta. Não é chamada direto: no fim, redireciona pra aplicação com o resultado do login ou do vínculo (`linked`, `accountInUse` ou `failed`).',
      responses: {
        302: redirectResponse('Redireciona de volta pra aplicação.'),
      },
    },
  },
};
