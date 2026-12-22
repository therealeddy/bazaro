import express from 'express';
import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';

import { app } from '../../src/app';
import { ValidationError } from '../../src/errors';
import { detectLocale, getTranslator } from '../../src/i18n';
import { handleKnownErrors } from '../../src/middlewares';
import { usersRepository } from '../../src/modules/users/repository';
import { newUser, signUp } from '../helpers';

const t = getTranslator('pt-BR');

function createAppThatRejects(fields: Record<string, unknown>) {
  const appThatRejects = express();
  const schema = z.object({ nickname: z.string(), favoriteColor: z.string() });

  appThatRejects.use(detectLocale);
  appThatRejects.get('/', () => {
    throw new ValidationError('users', schema.safeParse(fields).error!);
  });
  appThatRejects.use(handleKnownErrors);

  return appThatRejects;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('error handlers', () => {
  it('answers 400 when the body is not valid JSON', async () => {
    const response = await request(app)
      .post('/users')
      .set('Content-Type', 'application/json')
      .send('{ not json');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: t('errors.invalidBody') });
  });

  it('answers 400 when the body is not an object', async () => {
    const response = await signUp(['not', 'an', 'object']);

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: t('errors.invalidBody') });
  });

  it('leaves out the fields that have no translated message', async () => {
    const response = await request(createAppThatRejects({})).get('/');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: t('errors.invalidFields'),
      fields: { nickname: t('users.validation.nickname') },
    });
  });

  it('answers 409 when the database refuses a duplicate', async () => {
    await signUp();
    vi.spyOn(usersRepository, 'findByEmail').mockResolvedValue(null);
    vi.spyOn(usersRepository, 'findByNickname').mockResolvedValue(null);

    const response = await signUp({ ...newUser });

    expect(response.status).toBe(409);
    expect(response.body).toEqual({ error: t('errors.alreadyInUse') });
  });

  it('answers 500 with a generic message when something unexpected breaks', async () => {
    const response = await request(app).get('/debug-sentry');

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: t('errors.internal') });
  });
});
