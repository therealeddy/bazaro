import { generateKeyPair, SignJWT } from 'jose';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import request, { type Response } from 'supertest';
import { afterAll, afterEach, beforeAll } from 'vitest';

import { app } from '../../src/app';
import { env } from '../../src/config';

const GOOGLE_ISSUER = 'https://accounts.google.com';
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';

const googleServer = setupServer();

export function useGoogleServer() {
  beforeAll(() => {
    googleServer.listen({ onUnhandledFrame: 'bypass' });
  });

  afterEach(() => {
    googleServer.resetHandlers();
  });

  afterAll(() => {
    googleServer.close();
  });
}

export const googleAccount = {
  sub: 'google-account-1',
  email: 'jane.doe@gmail.com',
  email_verified: true,
  name: 'Jane Doe',
};

type GoogleClaims = Partial<typeof googleAccount>;

const { privateKey } = await generateKeyPair('RS256');

function signIdToken(claims: GoogleClaims) {
  return new SignJWT(claims)
    .setProtectedHeader({ alg: 'RS256' })
    .setIssuer(GOOGLE_ISSUER)
    .setAudience(env.GOOGLE_CLIENT_ID)
    .setIssuedAt()
    .setExpirationTime('5m')
    .sign(privateKey);
}

export function mockGoogleAccount(claims: GoogleClaims = googleAccount) {
  googleServer.use(
    http.post(GOOGLE_TOKEN_URL, async () =>
      HttpResponse.json({
        access_token: 'google-access-token',
        token_type: 'Bearer',
        expires_in: 3600,
        id_token: await signIdToken(claims),
      }),
    ),
  );
}

export function mockGoogleRejectingTheCode() {
  googleServer.use(
    http.post(GOOGLE_TOKEN_URL, () =>
      HttpResponse.json({ error: 'invalid_grant' }, { status: 400 }),
    ),
  );
}

export function getRedirectUrl(response: Response) {
  return new URL(response.get('Location') ?? '');
}

type Agent = ReturnType<typeof request.agent>;

async function startGoogleFlow(agent: Agent, path: string) {
  const response = await agent.get(path);
  const state = getRedirectUrl(response).searchParams.get('state') ?? '';

  return { response, state };
}

export function finishGoogleFlow(agent: Agent, state: string) {
  return agent.get('/auth/google/callback').query({ code: 'google-code', state });
}

export async function startGoogleLogin() {
  const agent = request.agent(app);

  return { agent, ...(await startGoogleFlow(agent, '/auth/google')) };
}

export function startGoogleLink(agent: Agent) {
  return startGoogleFlow(agent, '/auth/google/link');
}

export async function logInWithGoogle(claims: GoogleClaims = googleAccount) {
  mockGoogleAccount(claims);

  const { agent, state } = await startGoogleLogin();

  return finishGoogleFlow(agent, state);
}

export async function logInAsGoogleUser(claims: GoogleClaims = googleAccount) {
  mockGoogleAccount(claims);

  const { agent, state } = await startGoogleLogin();
  await finishGoogleFlow(agent, state);

  return agent;
}

export async function linkWithGoogle(agent: Agent, claims: GoogleClaims = googleAccount) {
  mockGoogleAccount(claims);

  const { state } = await startGoogleLink(agent);

  return finishGoogleFlow(agent, state);
}
