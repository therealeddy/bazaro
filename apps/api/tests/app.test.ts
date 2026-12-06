import request from 'supertest';
import { describe, expect, it } from 'vitest';

import { app } from '../src/app';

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
    expect(response.body).toEqual({ error: 'Rota não encontrada.' });
  });

  it('answers 404 in the language of the request', async () => {
    const response = await request(app).get('/unknown').set('Accept-Language', 'en-US');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Route not found.' });
  });
});
