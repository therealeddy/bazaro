import type { z } from 'zod';
import type { ZodOpenApiRequestBodyObject, ZodOpenApiResponseObject } from 'zod-openapi';

import { apiErrorResponseSchema } from '@bazaro/shared/errors';

export const SESSION_SECURITY_SCHEME = 'sessionCookie';

export const requiresSession = [{ [SESSION_SECURITY_SCHEME]: [] }];

export function jsonRequestBody(schema: z.ZodType, example: unknown): ZodOpenApiRequestBodyObject {
  return { required: true, content: { 'application/json': { schema, example } } };
}

export function jsonResponse(
  description: string,
  schema: z.ZodType,
  example: unknown,
): ZodOpenApiResponseObject {
  return { description, content: { 'application/json': { schema, example } } };
}

export function errorResponse(description: string): ZodOpenApiResponseObject {
  return { description, content: { 'application/json': { schema: apiErrorResponseSchema } } };
}

export function emptyResponse(description: string): ZodOpenApiResponseObject {
  return { description };
}

export function redirectResponse(description: string): ZodOpenApiResponseObject {
  return {
    description,
    headers: {
      Location: { description: 'Pra onde o navegador vai em seguida.', schema: { type: 'string' } },
    },
  };
}

export const unauthenticatedResponse = errorResponse(
  'Não há sessão válida. Entre com `POST /sessions` antes.',
);
