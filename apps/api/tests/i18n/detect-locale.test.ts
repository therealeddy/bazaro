import express from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';

import { detectLocale, getTranslator } from '../../src/i18n';

const t = getTranslator('pt-BR');
const tEnglish = getTranslator('en-US');

const app = express();

app.use(detectLocale);

app.get('/', (_req, res) => {
  res.json({ locale: res.locals.locale, message: res.locals.t('errors.routeNotFound') });
});

describe('detectLocale', () => {
  it('uses Portuguese when the request has no language', async () => {
    const response = await request(app).get('/');

    expect(response.headers['content-language']).toBe('pt-BR');
    expect(response.body).toEqual({ locale: 'pt-BR', message: t('errors.routeNotFound') });
  });

  it('uses the language of the Accept-Language header', async () => {
    const response = await request(app).get('/').set('Accept-Language', 'en-GB,en;q=0.9');

    expect(response.headers['content-language']).toBe('en-US');
    expect(response.body).toEqual({ locale: 'en-US', message: tEnglish('errors.routeNotFound') });
  });

  it('falls back to Portuguese for an unsupported language', async () => {
    const response = await request(app).get('/').set('Accept-Language', 'fr-FR');

    expect(response.headers['content-language']).toBe('pt-BR');
    expect(response.body.locale).toBe('pt-BR');
  });
});
