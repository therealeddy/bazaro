import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

import type { User } from '../../src/services/users/types';

export const server = setupServer();

export function apiUrl(path: string) {
  return `${import.meta.env.VITE_API_URL}${path}`;
}

export const currentUser: User = {
  id: 'user-1',
  name: 'Jane Doe',
  email: 'jane@example.com',
  nickname: 'jane_doe',
  emailVerifiedAt: null,
  avatar: null,
  hasPassword: true,
  providers: [],
  createdAt: '2026-12-01T00:00:00.000Z',
  updatedAt: '2026-12-01T00:00:00.000Z',
};

function unauthenticated() {
  return HttpResponse.json({ error: 'You need to log in.' }, { status: 401 });
}

export function mockGuest() {
  server.use(
    http.get(apiUrl('/users/me'), unauthenticated),
    http.post(apiUrl('/sessions/refresh'), unauthenticated),
  );
}

export function mockLoggedIn(user = currentUser) {
  server.use(http.get(apiUrl('/users/me'), () => HttpResponse.json(user)));
}
