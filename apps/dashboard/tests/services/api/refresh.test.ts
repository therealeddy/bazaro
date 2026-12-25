import { http, HttpResponse } from 'msw';
import { beforeEach, describe, expect, it } from 'vitest';

import { usersService } from '../../../src/services';
import { apiUrl, currentUser, server } from '../../helpers';

let isAccessTokenValid: boolean;
let refreshCount: number;

function mockExpiredAccessToken({ refreshStatus }: { refreshStatus: 204 | 401 | 500 }) {
  server.use(
    http.get(apiUrl('/users/me'), () =>
      isAccessTokenValid
        ? HttpResponse.json(currentUser)
        : HttpResponse.json({ error: 'Session expired.' }, { status: 401 }),
    ),
    http.post(apiUrl('/sessions/refresh'), () => {
      refreshCount += 1;

      if (refreshStatus !== 204) {
        return HttpResponse.json({ error: 'Could not renew.' }, { status: refreshStatus });
      }

      isAccessTokenValid = true;
      return new HttpResponse(null, { status: 204 });
    }),
  );
}

beforeEach(() => {
  isAccessTokenValid = false;
  refreshCount = 0;
});

describe('session refresh', () => {
  it('renews the session and repeats the request when the access token expired', async () => {
    mockExpiredAccessToken({ refreshStatus: 204 });

    await expect(usersService.getCurrent()).resolves.toEqual(currentUser);
    expect(refreshCount).toBe(1);
  });

  it('renews the session only once for requests made at the same time', async () => {
    mockExpiredAccessToken({ refreshStatus: 204 });

    await Promise.all([usersService.getCurrent(), usersService.getCurrent()]);

    expect(refreshCount).toBe(1);
  });

  it('ends the session when it can no longer be renewed', async () => {
    mockExpiredAccessToken({ refreshStatus: 401 });

    await expect(usersService.getCurrent()).resolves.toBeNull();
  });

  it('keeps the session when the renewal fails for another reason', async () => {
    mockExpiredAccessToken({ refreshStatus: 500 });

    await expect(usersService.getCurrent()).rejects.toMatchObject({ status: 500 });
  });

  it('sends the saved language to the API', async () => {
    let language: string | null = null;
    server.use(
      http.get(apiUrl('/users/me'), ({ request }) => {
        language = request.headers.get('Accept-Language');
        return HttpResponse.json(currentUser);
      }),
    );
    localStorage.setItem('@bazaro:locale', 'en-US');

    await usersService.getCurrent();

    expect(language).toBe('en-US');
  });
});
