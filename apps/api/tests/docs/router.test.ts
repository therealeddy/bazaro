import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type * as Monitoring from '@bazaro/monitoring/node';

import { getTranslator } from '../../src/i18n';

const t = getTranslator('pt-BR');
const credentials = { username: 'docs', password: 'secret:with:colons' };

async function loadAppInEnvironment(environment: string, docsCredentials?: typeof credentials) {
  vi.resetModules();
  vi.doMock('@bazaro/monitoring/node', async (importOriginal) => ({
    ...(await importOriginal<typeof Monitoring>()),
    environment,
  }));

  if (docsCredentials) {
    vi.stubEnv('SWAGGER_USERNAME', docsCredentials.username);
    vi.stubEnv('SWAGGER_PASSWORD', docsCredentials.password);
  }

  const { app } = await import('../../src/app');

  return app;
}

function basicAuthorization(username: string, password: string) {
  return `Basic ${Buffer.from(`${username}:${password}`).toString('base64')}`;
}

afterEach(() => {
  vi.doUnmock('@bazaro/monitoring/node');
  vi.unstubAllEnvs();
});

describe('docs locally', () => {
  it('serves the docs page without a login', async () => {
    const app = await loadAppInEnvironment('local');

    const response = await request(app).get('/swagger/');

    expect(response.status).toBe(200);
    expect(response.text).toContain('swagger-ui');
  });

  it('serves the OpenAPI document of every route', async () => {
    const app = await loadAppInEnvironment('local');

    const response = await request(app).get('/swagger/openapi.json');

    expect(response.status).toBe(200);
    expect(Object.keys(response.body.paths)).toEqual(
      expect.arrayContaining([
        '/users',
        '/users/me',
        '/users/me/password',
        '/sessions',
        '/sessions/refresh',
        '/auth/google',
        '/auth/google/link',
        '/auth/google/callback',
        '/health',
      ]),
    );
  });

  it('sends the OpenAPI document as a file to download', async () => {
    const app = await loadAppInEnvironment('local');

    const response = await request(app).get('/swagger/openapi.json?download');

    expect(response.status).toBe(200);
    expect(response.get('Content-Disposition')).toBe('attachment; filename=openapi.json');
  });
});

describe('docs on dev', () => {
  it('asks for a login', async () => {
    const app = await loadAppInEnvironment('dev', credentials);

    const response = await request(app).get('/swagger/openapi.json');

    expect(response.status).toBe(401);
    expect(response.get('WWW-Authenticate')).toContain('Basic');
    expect(response.body).toEqual({ error: t('errors.unauthenticated') });
  });

  it('refuses a wrong password', async () => {
    const app = await loadAppInEnvironment('dev', credentials);

    const response = await request(app)
      .get('/swagger/openapi.json')
      .set('Authorization', basicAuthorization(credentials.username, 'wrong'));

    expect(response.status).toBe(401);
  });

  it('refuses an authorization that is not Basic', async () => {
    const app = await loadAppInEnvironment('dev', credentials);

    const response = await request(app)
      .get('/swagger/openapi.json')
      .set('Authorization', 'Bearer some-token');

    expect(response.status).toBe(401);
  });

  it('serves the docs with the right login', async () => {
    const app = await loadAppInEnvironment('dev', credentials);

    const response = await request(app)
      .get('/swagger/openapi.json')
      .set('Authorization', basicAuthorization(credentials.username, credentials.password));

    expect(response.status).toBe(200);
    expect(response.body.info.title).toBe('Bazaro API');
  });

  it('hides the docs when the login is not configured', async () => {
    const app = await loadAppInEnvironment('dev');

    const response = await request(app).get('/swagger/openapi.json');

    expect(response.status).toBe(404);
  });
});

describe('docs in production', () => {
  it('does not exist', async () => {
    const app = await loadAppInEnvironment('production', credentials);

    const response = await request(app).get('/swagger/openapi.json');

    expect(response.status).toBe(404);
  });
});
