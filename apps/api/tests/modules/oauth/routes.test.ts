import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { app } from '../../../src/app';
import { env } from '../../../src/config';
import { prisma } from '../../../src/database';
import {
  getRedirectUrl,
  googleAccount,
  googleServer,
  logInWithGoogle,
  mockGoogleRejectingTheCode,
  newUser,
  signUp,
  startGoogleLogin,
} from '../../helpers';

const loginFailedUrl = `${env.DASHBOARD_URL}/login?error=oauth`;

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

beforeAll(() => {
  googleServer.listen({ onUnhandledFrame: 'bypass' });
});

afterEach(() => {
  googleServer.resetHandlers();
});

afterAll(() => {
  googleServer.close();
});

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

    const response = await agent
      .get('/auth/google/callback')
      .query({ code: 'google-code', state: 'forged-state' });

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

    const response = await agent.get('/auth/google/callback').query({ code: 'used-code', state });

    expect(response.headers.location).toBe(loginFailedUrl);
  });

  it('clears the temporary cookies', async () => {
    const response = await logInWithGoogle();

    expect(getCookies(response).find((cookie) => cookie.startsWith('oauth_state='))).toContain(
      'Expires=Thu, 01 Jan 1970',
    );
  });
});
