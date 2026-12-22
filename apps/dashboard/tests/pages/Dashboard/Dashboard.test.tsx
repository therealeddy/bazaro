import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { beforeEach, describe, expect, it } from 'vitest';

import { apiUrl, currentUser, mockLoggedIn, renderApp, server, t } from '../../helpers';

async function openDashboard() {
  await renderApp('/');
  await screen.findByRole('button', { name: t('dashboard.logout') });
}

beforeEach(() => {
  mockLoggedIn();
});

describe('Dashboard page', () => {
  it('shows the logged in user', async () => {
    await openDashboard();

    expect(screen.getByText(new RegExp(currentUser.nickname))).toBeInTheDocument();
  });

  it('logs out and goes back to the login page', async () => {
    let sessionDeleted = false;
    server.use(
      http.delete(apiUrl('/sessions'), () => {
        sessionDeleted = true;
        return new HttpResponse(null, { status: 204 });
      }),
    );
    await openDashboard();

    await userEvent.click(screen.getByRole('button', { name: t('dashboard.logout') }));

    expect(await screen.findByRole('heading', { name: t('login.title') })).toBeInTheDocument();
    expect(sessionDeleted).toBe(true);
  });
});
