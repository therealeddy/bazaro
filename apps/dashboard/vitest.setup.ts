import '@testing-library/jest-dom/vitest';

import { cleanup } from '@testing-library/react';
import axios from 'axios';
import { afterAll, afterEach, beforeAll, vi } from 'vitest';

import { server } from './tests/helpers/server';

vi.mock('@vercel/analytics/react', () => ({ Analytics: () => null }));
vi.mock('@vercel/speed-insights/react', () => ({ SpeedInsights: () => null }));

axios.defaults.adapter = 'fetch';

Object.defineProperty(navigator, 'locks', {
  value: { request: (_name: string, callback: () => unknown) => Promise.resolve().then(callback) },
});

beforeAll(() => {
  server.listen({ onUnhandledFrame: 'error' });
});

afterEach(() => {
  cleanup();
  server.resetHandlers();
  localStorage.clear();
});

afterAll(() => {
  server.close();
});
