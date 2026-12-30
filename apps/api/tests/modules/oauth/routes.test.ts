import request from 'supertest';
import { describe, expect, it } from 'vitest';

import { app } from '../../../src/app';
import { env } from '../../../src/config';
import { prisma } from '../../../src/database';
import { getTranslator } from '../../../src/i18n';
import {
  finishGoogleFlow,
  getRedirectUrl,
  googleAccount,
  linkWithGoogle,
  logIn,
  logInAsGoogleUser,
  logInWithGoogle,
  mockGoogleAccount,
  mockGoogleRejectingTheCode,
  newUser,
  signUp,
  startGoogleLink,
  startGoogleLogin,
  useGoogleServer,
} from '../../helpers';

const t = getTranslator('pt-BR');
const loginFailedUrl = `${env.DASHBOARD_URL}/login?error=oauth`;

function getAccountUrl(result: string) {
  return `${env.DASHBOARD_URL}/settings/account?google=${result}`;
}

function getCookies(response: { get(name: string): string[] | undefined }) {
  return response.get('Set-Cookie') ?? [];
}

function findUserWithEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
    include: { oauthAccounts: true },
    omit: { passwordHash: false },
  });
}

function findGoogleUser() {
  return findUserWithEmail(googleAccount.email);
}

function logInWithPassword() {
  return request(app).post('/sessions').send({ login: newUser.email, password: newUser.password });
}

async function logInWithNewUser() {
  await signUp();

  return logIn();
}

useGoogleServer();

describe('GET /auth/google', () => {
  it('sends the user to Google with the state and the PKCE challenge', async () => {
    const { response } = await startGoogleLogin();
    const googleUrl = getRedirectUrl(response);

    expect(response.status).toBe(302);
    expect(googleUrl.origin).toBe('https://accounts.google.com');
    expect(googleUrl.searchParams.get('client_id')).toBe(env.GOOGLE_CLIENT_ID);
    expect(googleUrl.searchParams.get('redirect_uri')).toBe(`${env.API_URL}/auth/google/callback`);
    expect(googleUrl.searchParams.get('code_challenge_method')).toBe('S256');
    expect(googleUrl.searchParams.get('state')).toBeTruthy();
  });

  it('keeps the state and the code verifier in cookies only for the auth routes', async () => {
    const { response } = await startGoogleLogin();
    const cookies = getCookies(response);

    expect(cookies.find((cookie) => cookie.startsWith('oauth_state='))).toContain('Path=/auth');
    expect(cookies.find((cookie) => cookie.startsWith('oauth_code_verifier='))).toContain(
      'HttpOnly',
    );
    expect(cookies.find((cookie) => cookie.startsWith('oauth_intent='))).toContain(
      'oauth_intent=login',
    );
  });
});

describe('GET /auth/google/callback', () => {
  it('creates the user, logs in and goes back to the dashboard', async () => {
    const response = await logInWithGoogle();
    const user = await findGoogleUser();

    expect(response.status).toBe(302);
    expect(response.headers.location).toBe(env.DASHBOARD_URL);
    expect(getCookies(response).some((cookie) => cookie.startsWith('access_token='))).toBe(true);
    expect(user).toMatchObject({
      name: googleAccount.name,
      nickname: 'jane_doe',
      passwordHash: null,
      oauthAccounts: [{ provider: 'google', providerAccountId: googleAccount.sub }],
    });
    expect(user?.emailVerifiedAt).toBeInstanceOf(Date);
  });

  it('logs in the same user again on the next login', async () => {
    await logInWithGoogle();
    await logInWithGoogle();

    expect(await prisma.user.count()).toBe(1);
  });

  it('links the Google account to the user whose email is already verified', async () => {
    await signUp();
    await prisma.user.update({
      where: { email: newUser.email },
      data: { emailVerifiedAt: new Date() },
    });

    const response = await logInWithGoogle({ ...googleAccount, email: newUser.email });
    const user = await findUserWithEmail(newUser.email);

    expect(response.headers.location).toBe(env.DASHBOARD_URL);
    expect(await prisma.user.count()).toBe(1);
    expect(user?.oauthAccounts).toHaveLength(1);
    expect((await logInWithPassword()).status).toBe(204);
  });

  it('takes over an unverified account with the same email from whoever created it', async () => {
    await signUp();
    await logInWithPassword();

    await logInWithGoogle({ ...googleAccount, email: newUser.email });
    const user = await findUserWithEmail(newUser.email);

    expect(user).toMatchObject({
      passwordHash: null,
      oauthAccounts: [{ provider: 'google', providerAccountId: googleAccount.sub }],
    });
    expect(user?.emailVerifiedAt).toBeInstanceOf(Date);
    expect(await prisma.session.count({ where: { userId: user?.id, revokedAt: null } })).toBe(1);
    expect((await logInWithPassword()).status).toBe(401);
  });

  it('picks another nickname when the one from the email is taken', async () => {
    await signUp();

    await logInWithGoogle();
    const user = await findGoogleUser();

    expect(user?.nickname).toMatch(/^jane_doe_\d{4}$/);
  });

  it('uses the email as the name when Google sends no name', async () => {
    await logInWithGoogle({ ...googleAccount, name: undefined });
    const user = await findGoogleUser();

    expect(user?.name).toBe('jane_doe');
  });

  it('refuses an email that Google has not verified', async () => {
    const response = await logInWithGoogle({ ...googleAccount, email_verified: false });

    expect(response.headers.location).toBe(loginFailedUrl);
    expect(await prisma.user.count()).toBe(0);
  });

  it('refuses an account without an email', async () => {
    const response = await logInWithGoogle({ ...googleAccount, email: undefined });

    expect(response.headers.location).toBe(loginFailedUrl);
  });

  it('refuses a state different from the one in the cookie', async () => {
    const { agent } = await startGoogleLogin();

    const response = await finishGoogleFlow(agent, 'forged-state');

    expect(response.headers.location).toBe(loginFailedUrl);
  });

  it('refuses a callback that did not start at the login route', async () => {
    const { state } = await startGoogleLogin();

    const response = await request(app)
      .get('/auth/google/callback')
      .query({ code: 'google-code', state });

    expect(response.headers.location).toBe(loginFailedUrl);
  });

  it('refuses a code that Google rejects', async () => {
    mockGoogleRejectingTheCode();
    const { agent, state } = await startGoogleLogin();

    const response = await finishGoogleFlow(agent, state);

    expect(response.headers.location).toBe(loginFailedUrl);
  });

  it('clears the temporary cookies', async () => {
    const response = await logInWithGoogle();
    const cookies = getCookies(response);

    expect(cookies.find((cookie) => cookie.startsWith('oauth_state='))).toContain(
      'Expires=Thu, 01 Jan 1970',
    );
    expect(cookies.find((cookie) => cookie.startsWith('oauth_intent='))).toContain(
      'Expires=Thu, 01 Jan 1970',
    );
  });
});

describe('GET /auth/google/link', () => {
  it('refuses a request without a session', async () => {
    const response = await request(app).get('/auth/google/link');

    expect(response.status).toBe(401);
  });

  it('sends the logged in user to Google to link the account', async () => {
    const agent = await logInWithNewUser();

    const { response } = await startGoogleLink(agent);

    expect(response.status).toBe(302);
    expect(getRedirectUrl(response).origin).toBe('https://accounts.google.com');
    expect(getCookies(response).find((cookie) => cookie.startsWith('oauth_intent='))).toContain(
      'oauth_intent=link',
    );
  });
});

describe('GET /auth/google/callback to link an account', () => {
  it('links the Google account to the logged in user', async () => {
    const agent = await logInWithNewUser();

    const response = await linkWithGoogle(agent);
    const user = await findUserWithEmail(newUser.email);

    expect(response.headers.location).toBe(getAccountUrl('linked'));
    expect(user?.oauthAccounts).toMatchObject([
      { provider: 'google', providerAccountId: googleAccount.sub },
    ]);
    expect(user?.emailVerifiedAt).toBeNull();
    expect(getCookies(response).some((cookie) => cookie.startsWith('access_token='))).toBe(false);
  });

  it('verifies the email when Google has the same one', async () => {
    const agent = await logInWithNewUser();

    await linkWithGoogle(agent, { ...googleAccount, email: newUser.email });
    const user = await findUserWithEmail(newUser.email);

    expect(user?.emailVerifiedAt).toBeInstanceOf(Date);
  });

  it('keeps the date of an email that was already verified', async () => {
    const verifiedAt = new Date('2026-01-01T00:00:00.000Z');
    const agent = await logInWithNewUser();
    await prisma.user.update({
      where: { email: newUser.email },
      data: { emailVerifiedAt: verifiedAt },
    });

    await linkWithGoogle(agent, { ...googleAccount, email: newUser.email });
    const user = await findUserWithEmail(newUser.email);

    expect(user?.emailVerifiedAt).toEqual(verifiedAt);
  });

  it('answers linked when the account is already linked to the same user', async () => {
    const agent = await logInWithNewUser();
    await linkWithGoogle(agent);

    const response = await linkWithGoogle(agent);

    expect(response.headers.location).toBe(getAccountUrl('linked'));
    expect(await prisma.oauthAccount.count()).toBe(1);
  });

  it('refuses a Google account that belongs to another user', async () => {
    await signUp();
    await logInWithGoogle();
    const agent = await logIn();

    const response = await linkWithGoogle(agent);

    expect(response.headers.location).toBe(getAccountUrl('accountInUse'));
    expect((await findUserWithEmail(newUser.email))?.oauthAccounts).toHaveLength(0);
  });

  it('refuses a second Google account for the same user', async () => {
    const agent = await logInWithNewUser();
    await linkWithGoogle(agent);

    const response = await linkWithGoogle(agent, { ...googleAccount, sub: 'google-account-2' });

    expect(response.headers.location).toBe(getAccountUrl('failed'));
    expect(await prisma.oauthAccount.count()).toBe(1);
  });

  it('refuses an email that Google has not verified', async () => {
    const agent = await logInWithNewUser();

    const response = await linkWithGoogle(agent, { ...googleAccount, email_verified: false });

    expect(response.headers.location).toBe(getAccountUrl('failed'));
    expect(await prisma.oauthAccount.count()).toBe(0);
  });

  it('refuses a code that Google rejects', async () => {
    const agent = await logInWithNewUser();
    mockGoogleRejectingTheCode();
    const { state } = await startGoogleLink(agent);

    const response = await finishGoogleFlow(agent, state);

    expect(response.headers.location).toBe(getAccountUrl('failed'));
  });

  it('refuses when the user logged out before coming back', async () => {
    const agent = await logInWithNewUser();
    mockGoogleAccount();
    const { state } = await startGoogleLink(agent);
    await agent.delete('/sessions');

    const response = await finishGoogleFlow(agent, state);

    expect(response.headers.location).toBe(getAccountUrl('failed'));
    expect(await prisma.oauthAccount.count()).toBe(0);
  });

  it('refuses when the user no longer exists', async () => {
    const agent = await logInWithNewUser();
    mockGoogleAccount();
    const { state } = await startGoogleLink(agent);
    await prisma.user.deleteMany();

    const response = await finishGoogleFlow(agent, state);

    expect(response.headers.location).toBe(getAccountUrl('failed'));
  });
});

describe('DELETE /auth/google', () => {
  it('refuses a request without a session', async () => {
    const response = await request(app).delete('/auth/google');

    expect(response.status).toBe(401);
  });

  it('unlinks the Google account of a user with a password', async () => {
    const agent = await logInWithNewUser();
    await linkWithGoogle(agent);

    const response = await agent.delete('/auth/google');

    expect(response.status).toBe(204);
    expect(await prisma.oauthAccount.count()).toBe(0);
  });

  it('refuses to unlink the only way a user has to log in', async () => {
    const agent = await logInAsGoogleUser();

    const response = await agent.delete('/auth/google');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: t('oauth.errors.passwordRequired') });
    expect(await prisma.oauthAccount.count()).toBe(1);
  });

  it('refuses when the user no longer exists', async () => {
    const agent = await logInWithNewUser();
    await prisma.user.deleteMany();

    const response = await agent.delete('/auth/google');

    expect(response.status).toBe(400);
  });
});
