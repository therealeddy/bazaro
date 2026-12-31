import { SignJWT } from 'jose';
import request from 'supertest';
import { describe, expect, it } from 'vitest';

import { app } from '../../../src/app';
import { env } from '../../../src/config';
import { prisma } from '../../../src/database';
import { getTranslator } from '../../../src/i18n';
import {
  linkWithGoogle,
  logIn,
  logInAsGoogleUser,
  newUser,
  signUp,
  useGoogleServer,
} from '../../helpers';

const t = getTranslator('pt-BR');
const tEnglish = getTranslator('en-US');
const newPassword = 'NewPassword123!';
const passwordChange = { newPassword, newPasswordConfirmation: newPassword };

function getCookie(response: request.Response, name: string) {
  const cookies: string[] = response.get('Set-Cookie') ?? [];

  return cookies.find((cookie) => cookie.startsWith(`${name}=`));
}

function submitLogin(password: string) {
  return request(app).post('/sessions').send({ login: newUser.email, password });
}

async function logInWithNewUser() {
  await signUp();

  return logIn();
}

useGoogleServer();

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

  it('rejects a password confirmation that does not match', async () => {
    const response = await signUp({ ...newUser, passwordConfirmation: 'Other123!' });

    expect(response.status).toBe(400);
    expect(response.body.fields).toEqual({
      passwordConfirmation: t('users.validation.passwordConfirmation'),
    });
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
    expect(response.body).toMatchObject({
      email: newUser.email,
      nickname: newUser.nickname,
      avatar: null,
      hasPassword: true,
      providers: [],
    });
    expect(response.body).not.toHaveProperty('passwordHash');
    expect(response.body).not.toHaveProperty('oauthAccounts');
  });

  it('tells a user without a password and the linked providers', async () => {
    const agent = await logInAsGoogleUser();

    const response = await agent.get('/users/me');

    expect(response.body).toMatchObject({ hasPassword: false, providers: ['google'] });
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

describe('PATCH /users/me', () => {
  it('refuses a request without a session', async () => {
    const response = await request(app).patch('/users/me').send({ name: 'Janet Doe' });

    expect(response.status).toBe(401);
  });

  it('updates the profile and answers the new one', async () => {
    const agent = await logInWithNewUser();

    const response = await agent
      .patch('/users/me')
      .send({ name: 'Janet Doe', nickname: 'janet', avatar: 'panda' });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      name: 'Janet Doe',
      nickname: 'janet',
      avatar: 'panda',
      hasPassword: true,
      providers: [],
    });
    expect(await prisma.user.findUnique({ where: { email: newUser.email } })).toMatchObject({
      name: 'Janet Doe',
      nickname: 'janet',
      avatar: 'panda',
    });
  });

  it('changes only the fields that are sent', async () => {
    const agent = await logInWithNewUser();
    await agent.patch('/users/me').send({ avatar: 'owl' });

    const response = await agent.patch('/users/me').send({ avatar: null });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      name: newUser.name,
      nickname: newUser.nickname,
      avatar: null,
    });
  });

  it('keeps the nickname the user already has', async () => {
    const agent = await logInWithNewUser();

    const response = await agent.patch('/users/me').send({ nickname: newUser.nickname });

    expect(response.status).toBe(200);
  });

  it('refuses a nickname that belongs to another user', async () => {
    await signUp({ ...newUser, email: 'other@example.com', nickname: 'other_jane' });
    const agent = await logInWithNewUser();

    const response = await agent.patch('/users/me').send({ nickname: 'other_jane' });

    expect(response.status).toBe(409);
    expect(response.body.fields).toEqual({ nickname: t('users.errors.nicknameAlreadyInUse') });
  });

  it('names every field that is not valid', async () => {
    const agent = await logInWithNewUser();

    const response = await agent
      .patch('/users/me')
      .send({ name: 'J', nickname: 'Not Valid', avatar: 'dragon' });

    expect(response.status).toBe(400);
    expect(response.body.fields).toEqual({
      name: t('users.validation.name'),
      nickname: t('users.validation.nickname'),
      avatar: t('users.validation.avatar'),
    });
  });
});

describe('PUT /users/me/password', () => {
  it('refuses a request without a session', async () => {
    const response = await request(app)
      .put('/users/me/password')
      .send({ currentPassword: newUser.password, ...passwordChange });

    expect(response.status).toBe(401);
  });

  it('changes the password and keeps only the current session', async () => {
    const agent = await logInWithNewUser();
    const otherDevice = await logIn();

    const response = await agent
      .put('/users/me/password')
      .send({ currentPassword: newUser.password, ...passwordChange });

    expect(response.status).toBe(204);
    expect(getCookie(response, 'access_token')).toContain('HttpOnly');
    expect(getCookie(response, 'refresh_token')).toContain('Path=/sessions');
    expect((await agent.get('/users/me')).status).toBe(200);
    expect((await agent.post('/sessions/refresh')).status).toBe(204);
    expect((await otherDevice.post('/sessions/refresh')).status).toBe(401);
    expect((await submitLogin(newUser.password)).status).toBe(401);
    expect((await submitLogin(newPassword)).status).toBe(204);
  });

  it('refuses a wrong current password', async () => {
    const agent = await logInWithNewUser();

    const response = await agent
      .put('/users/me/password')
      .send({ currentPassword: 'Wrong123!', ...passwordChange });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: t('users.errors.wrongCurrentPassword'),
      fields: { currentPassword: t('users.errors.wrongCurrentPassword') },
    });
  });

  it('asks for the current password of a user who has one', async () => {
    const agent = await logInWithNewUser();

    const response = await agent.put('/users/me/password').send(passwordChange);

    expect(response.status).toBe(400);
    expect(response.body.fields).toEqual({
      currentPassword: t('users.errors.wrongCurrentPassword'),
    });
  });

  it('refuses a weak new password', async () => {
    const agent = await logInWithNewUser();

    const response = await agent.put('/users/me/password').send({
      currentPassword: newUser.password,
      newPassword: 'password',
      newPasswordConfirmation: 'password',
    });

    expect(response.status).toBe(400);
    expect(response.body.fields).toEqual({ newPassword: t('users.validation.newPassword') });
  });

  it('refuses a new password confirmation that does not match', async () => {
    const agent = await logInWithNewUser();

    const response = await agent.put('/users/me/password').send({
      currentPassword: newUser.password,
      newPassword,
      newPasswordConfirmation: 'Other123!',
    });

    expect(response.status).toBe(400);
    expect(response.body.fields).toEqual({
      newPasswordConfirmation: t('users.validation.newPasswordConfirmation'),
    });
  });

  it('creates a password for a user who logs in with Google', async () => {
    const agent = await logInAsGoogleUser();

    const response = await agent.put('/users/me/password').send(passwordChange);

    expect(response.status).toBe(204);
    expect((await agent.get('/users/me')).body).toMatchObject({ hasPassword: true });
  });

  it('answers 404 when the user no longer exists', async () => {
    const agent = await logInWithNewUser();
    await prisma.user.deleteMany();

    const response = await agent.put('/users/me/password').send(passwordChange);

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: t('users.errors.notFound') });
  });
});

describe('DELETE /users/me', () => {
  it('refuses a request without a session', async () => {
    const response = await request(app).delete('/users/me');

    expect(response.status).toBe(401);
  });

  it('deletes the user with the sessions and the linked accounts', async () => {
    const agent = await logInWithNewUser();
    await linkWithGoogle(agent);

    const response = await agent.delete('/users/me');

    expect(response.status).toBe(204);
    expect(await prisma.user.count()).toBe(0);
    expect(await prisma.session.count()).toBe(0);
    expect(await prisma.oauthAccount.count()).toBe(0);
  });

  it('clears the session cookies', async () => {
    const agent = await logInWithNewUser();

    const response = await agent.delete('/users/me');

    expect(getCookie(response, 'access_token')).toContain('Expires=Thu, 01 Jan 1970');
    expect(getCookie(response, 'refresh_token')).toContain('Expires=Thu, 01 Jan 1970');
    expect((await agent.get('/users/me')).status).toBe(401);
  });
});
