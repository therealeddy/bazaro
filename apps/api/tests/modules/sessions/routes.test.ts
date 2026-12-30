import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';

import { app } from '../../../src/app';
import { prisma } from '../../../src/database';
import { getTranslator } from '../../../src/i18n';
import { newUser, signUp } from '../../helpers';

const t = getTranslator('pt-BR');
const invalidCredentials = t('sessions.errors.invalidCredentials');

function submitLogin(login: string, password = newUser.password) {
  return request(app).post('/sessions').send({ login, password });
}

function refreshSession(refreshCookie = '') {
  return request(app).post('/sessions/refresh').set('Cookie', refreshCookie);
}

function getCookie(response: request.Response, name: string) {
  const cookies: string[] = response.get('Set-Cookie') ?? [];

  return cookies.find((cookie) => cookie.startsWith(`${name}=`));
}

function getCookieToSend(response: request.Response, name: string) {
  const [nameAndValue = ''] = getCookie(response, name)?.split(';') ?? [];

  return nameAndValue;
}

beforeEach(async () => {
  await signUp();
});

describe('POST /sessions', () => {
  it('logs in with the email and sets the session cookies', async () => {
    const response = await submitLogin(newUser.email);

    expect(response.status).toBe(204);
    expect(getCookie(response, 'access_token')).toContain('HttpOnly');
    expect(getCookie(response, 'refresh_token')).toContain('HttpOnly');
  });

  it('sends the refresh token only to the session routes', async () => {
    const response = await submitLogin(newUser.email);

    expect(getCookie(response, 'refresh_token')).toContain('Path=/sessions');
  });

  it('logs in with the nickname, in any case', async () => {
    const response = await submitLogin(newUser.nickname.toUpperCase());

    expect(response.status).toBe(204);
  });

  it('refuses a wrong password', async () => {
    const response = await submitLogin(newUser.email, 'Wrong123!');

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: invalidCredentials });
    expect(getCookie(response, 'access_token')).toBeUndefined();
  });

  it('answers an unknown user the same way as a wrong password', async () => {
    const response = await submitLogin('nobody@example.com');

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: invalidCredentials });
  });

  it('asks for the missing fields', async () => {
    const response = await request(app).post('/sessions').send({ login: '', password: '' });

    expect(response.status).toBe(400);
    expect(response.body.fields).toEqual({
      login: t('sessions.validation.login'),
      password: t('sessions.validation.password'),
    });
  });
});

describe('POST /sessions/refresh', () => {
  it('renews the session with new tokens', async () => {
    const login = await submitLogin(newUser.email);
    const oldRefreshCookie = getCookieToSend(login, 'refresh_token');

    const response = await refreshSession(oldRefreshCookie);

    expect(response.status).toBe(204);
    expect(getCookie(response, 'access_token')).toBeDefined();
    expect(getCookieToSend(response, 'refresh_token')).not.toBe(oldRefreshCookie);
  });

  it('refuses a request without the refresh token', async () => {
    const response = await refreshSession();

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: t('sessions.errors.invalidRefreshToken') });
  });

  it('refuses an expired session', async () => {
    const login = await submitLogin(newUser.email);
    await prisma.session.updateMany({ data: { expiresAt: new Date(Date.now() - 1000) } });

    const response = await refreshSession(getCookieToSend(login, 'refresh_token'));

    expect(response.status).toBe(401);
  });

  it('ends every session of the user when a refresh token is reused', async () => {
    const laptop = getCookieToSend(await submitLogin(newUser.email), 'refresh_token');
    const phone = getCookieToSend(await submitLogin(newUser.email), 'refresh_token');
    await refreshSession(laptop);

    const reused = await refreshSession(laptop);
    const phoneRefresh = await refreshSession(phone);

    expect(reused.status).toBe(401);
    expect(phoneRefresh.status).toBe(401);
  });
});

describe('DELETE /sessions', () => {
  it('ends the session and clears the cookies', async () => {
    const login = await submitLogin(newUser.email);
    const refreshCookie = getCookieToSend(login, 'refresh_token');

    const response = await request(app).delete('/sessions').set('Cookie', refreshCookie);

    expect(response.status).toBe(204);
    expect(getCookie(response, 'access_token')).toContain('Expires=Thu, 01 Jan 1970');
    expect(getCookie(response, 'refresh_token')).toContain('Expires=Thu, 01 Jan 1970');
    expect((await refreshSession(refreshCookie)).status).toBe(401);
  });

  it('answers 204 even without a session', async () => {
    const response = await request(app).delete('/sessions');

    expect(response.status).toBe(204);
  });
});
