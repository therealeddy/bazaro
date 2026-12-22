import { SignJWT } from 'jose';
import request from 'supertest';
import { describe, expect, it } from 'vitest';

import { app } from '../../../src/app';
import { env } from '../../../src/config';
import { prisma } from '../../../src/database';
import { getTranslator } from '../../../src/i18n';
import { logIn, newUser, signUp } from '../../helpers';

const t = getTranslator('pt-BR');
const tEnglish = getTranslator('en-US');

describe('POST /users', () => {
  it('creates the user and answers without the password', async () => {
    const response = await signUp();

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      name: newUser.name,
      email: newUser.email,
      nickname: newUser.nickname,
    });
    expect(response.body).not.toHaveProperty('passwordHash');
  });

  it('stores only a hash of the password', async () => {
    await signUp();

    const user = await prisma.user.findUnique({
      where: { email: newUser.email },
      omit: { passwordHash: false },
    });

    expect(user?.passwordHash).toBeTruthy();
    expect(user?.passwordHash).not.toBe(newUser.password);
  });

  it('rejects a weak password and names the field', async () => {
    const response = await signUp({ ...newUser, password: 'password123' });

    expect(response.status).toBe(400);
    expect(response.body.fields).toHaveProperty('password');
    expect(await prisma.user.count()).toBe(0);
  });

  it('rejects an email with uppercase letters', async () => {
    const response = await signUp({ ...newUser, email: 'Jane@example.com' });

    expect(response.status).toBe(400);
    expect(response.body.fields).toHaveProperty('email');
  });

  it('refuses an email that is already in use', async () => {
    await signUp();

    const response = await signUp({ ...newUser, nickname: 'other_jane' });

    expect(response.status).toBe(409);
    expect(response.body).toEqual({
      error: t('users.errors.emailAlreadyInUse'),
      fields: { email: t('users.errors.emailAlreadyInUse') },
    });
  });

  it('refuses a nickname that is already in use', async () => {
    await signUp();

    const response = await signUp({ ...newUser, email: 'other@example.com' });

    expect(response.status).toBe(409);
    expect(response.body.fields).toEqual({ nickname: t('users.errors.nicknameAlreadyInUse') });
  });

  it('answers in the language of the request', async () => {
    await signUp();

    const response = await signUp().set('Accept-Language', 'en-US');

    expect(response.body.error).toBe(tEnglish('users.errors.emailAlreadyInUse'));
  });
});

describe('GET /users/me', () => {
  it('answers the logged in user', async () => {
    await signUp();
    const agent = await logIn();

    const response = await agent.get('/users/me');

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ email: newUser.email, nickname: newUser.nickname });
    expect(response.body).not.toHaveProperty('passwordHash');
  });

  it('refuses a request without a session', async () => {
    const response = await request(app).get('/users/me');

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: t('errors.unauthenticated') });
  });

  it('answers 404 when the user no longer exists', async () => {
    await signUp();
    const agent = await logIn();
    await prisma.user.deleteMany();

    const response = await agent.get('/users/me');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: t('users.errors.notFound') });
  });

  it('refuses a token that does not name a user', async () => {
    const tokenWithoutUser = await new SignJWT()
      .setProtectedHeader({ alg: 'HS256' })
      .sign(new TextEncoder().encode(env.JWT_SECRET));

    const response = await request(app)
      .get('/users/me')
      .set('Cookie', `access_token=${tokenWithoutUser}`);

    expect(response.status).toBe(401);
  });

  it('refuses a forged access token', async () => {
    const response = await request(app)
      .get('/users/me')
      .set('Cookie', 'access_token=forged.token.value');

    expect(response.status).toBe(401);
  });
});
