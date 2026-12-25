import request from 'supertest';
import { describe, expect, it } from 'vitest';

import { app } from '../src/app';
import { env } from '../src/config';
import { getTranslator } from '../src/i18n';

const t = getTranslator('pt-BR');
const tEnglish = getTranslator('en-US');

describe('GET /health', () => {
  it('reports that the API is up', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok', service: 'Bazaro API' });
  });
});

describe('unknown routes', () => {
  it('answers 404 in Portuguese by default', async () => {
    const response = await request(app).get('/unknown');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: t('errors.routeNotFound') });
  });

  it('answers 404 in the language of the request', async () => {
    const response = await request(app).get('/unknown').set('Accept-Language', 'en-US');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: tEnglish('errors.routeNotFound') });
  });
});

describe('CORS', () => {
  it('lets the dashboard call the API with cookies', async () => {
    const response = await request(app)
      .options('/sessions')
      .set('Origin', env.DASHBOARD_URL)
      .set('Access-Control-Request-Method', 'POST');

    expect(response.status).toBe(204);
    expect(response.headers['access-control-allow-origin']).toBe(env.DASHBOARD_URL);
    expect(response.headers['access-control-allow-credentials']).toBe('true');
  });

  it('does not let other sites call the API', async () => {
    const response = await request(app)
      .options('/sessions')
      .set('Origin', 'https://evil.example.com')
      .set('Access-Control-Request-Method', 'POST');

    expect(response.headers['access-control-allow-origin']).not.toBe('https://evil.example.com');
  });
});
