import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';

import { apiUrl, mockGuest, mockLoggedIn, renderApp, server, t } from '../helpers';

describe('routes', () => {
  it('sends a guest from the dashboard to the login page', async () => {
    mockGuest();

    await renderApp('/');

    expect(await screen.findByRole('heading', { name: t('login.title') })).toBeInTheDocument();
  });

  it('sends a logged in user from the login page to the dashboard', async () => {
    mockLoggedIn();

    await renderApp('/login');

    expect(
      await screen.findByRole('button', { name: t('loggedLayout.logout') }),
    ).toBeInTheDocument();
  });

  it('sends an unknown address to the login page', async () => {
    mockGuest();

    await renderApp('/does-not-exist');

    expect(await screen.findByRole('heading', { name: t('login.title') })).toBeInTheDocument();
  });

  it('shows the error page when the user cannot be loaded', async () => {
    server.use(
      http.get(apiUrl('/users/me'), () =>
        HttpResponse.json({ error: 'Something went wrong.' }, { status: 500 }),
      ),
    );

    await renderApp('/');

    expect(await screen.findByRole('heading', { name: t('errorPage.title') })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: t('errorPage.retry') })).toBeInTheDocument();
  });
});
