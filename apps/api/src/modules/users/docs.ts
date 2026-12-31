import type { ZodOpenApiPathsObject } from 'zod-openapi';

import {
  changePasswordSchema,
  createUserSchema,
  updateProfileSchema,
  userSchema,
} from '@bazaro/shared/modules';

import {
  emptyResponse,
  errorResponse,
  jsonRequestBody,
  jsonResponse,
  requiresSession,
  unauthenticatedResponse,
} from '../../docs/helpers';

const createdUserSchema = userSchema.omit({ hasPassword: true, providers: true });

const createdUserExample = {
  id: '01974e5a-6b1c-7a3d-9f2e-4c8b1d0a5e7f',
  name: 'Jane Doe',
  email: 'jane@example.com',
  nickname: 'jane_doe',
  avatar: null,
  emailVerifiedAt: null,
  createdAt: '2026-12-31T12:00:00.000Z',
  updatedAt: '2026-12-31T12:00:00.000Z',
};

const userExample = {
  ...createdUserExample,
  avatar: 'panda',
  hasPassword: true,
  providers: ['google'],
};

const userNotFoundResponse = errorResponse('O usuário desta sessão não existe mais.');

const tags = ['Users'];

export const usersPaths: ZodOpenApiPathsObject = {
  '/users': {
    post: {
      tags,
      summary: 'Cria uma conta',
      description: 'Não faz login: chame `POST /sessions` em seguida.',
      requestBody: jsonRequestBody(createUserSchema, {
        name: 'Jane Doe',
        email: 'jane@example.com',
        nickname: 'jane_doe',
        password: 'Password123!',
        passwordConfirmation: 'Password123!',
      }),
      responses: {
        201: jsonResponse('A conta foi criada.', createdUserSchema, createdUserExample),
        400: errorResponse('Alguns campos são inválidos. O `fields` diz quais e por quê.'),
        409: errorResponse('O e-mail ou o nickname já está em uso.'),
      },
    },
  },
  '/users/me': {
    get: {
      tags,
      summary: 'Busca o usuário logado',
      description: 'Responde o perfil do usuário desta sessão.',
      security: requiresSession,
      responses: {
        200: jsonResponse('O usuário logado.', userSchema, userExample),
        401: unauthenticatedResponse,
        404: userNotFoundResponse,
      },
    },
    patch: {
      tags,
      summary: 'Atualiza o perfil',
      description:
        'Muda o nome, o nickname ou o avatar. Mande só os campos que mudam; `avatar: null` volta pras iniciais.',
      security: requiresSession,
      requestBody: jsonRequestBody(updateProfileSchema, { name: 'Jane Doe', avatar: 'fox' }),
      responses: {
        200: jsonResponse('O usuário atualizado.', userSchema, { ...userExample, avatar: 'fox' }),
        400: errorResponse('Alguns campos são inválidos. O `fields` diz quais e por quê.'),
        401: unauthenticatedResponse,
        404: userNotFoundResponse,
        409: errorResponse('O nickname já está em uso.'),
      },
    },
    delete: {
      tags,
      summary: 'Exclui a conta',
      description:
        'Apaga o usuário com todas as sessões e contas conectadas, e limpa os cookies de sessão. Não dá pra desfazer.',
      security: requiresSession,
      responses: {
        204: emptyResponse('A conta foi excluída.'),
        401: unauthenticatedResponse,
      },
    },
  },
  '/users/me/password': {
    put: {
      tags,
      summary: 'Troca ou cria a senha',
      description:
        'Troca a senha, pedindo a atual. Quem só entra pelo Google cria uma senha sem o `currentPassword`. Todas as outras sessões são encerradas e esta ganha cookies novos.',
      security: requiresSession,
      requestBody: jsonRequestBody(changePasswordSchema, {
        currentPassword: 'Password123!',
        newPassword: 'NewPassword123!',
        newPasswordConfirmation: 'NewPassword123!',
      }),
      responses: {
        204: emptyResponse('A senha foi trocada.'),
        400: errorResponse('Alguns campos são inválidos ou a senha atual está errada.'),
        401: unauthenticatedResponse,
        404: userNotFoundResponse,
      },
    },
  },
};
