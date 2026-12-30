import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { beforeEach, describe, expect, it } from 'vitest';

import { apiUrl, mockGuest, mockLoggedIn, renderApp, server, t } from '../../helpers';

async function openLoginPage(path = '/login') {
  await renderApp(path);
  await screen.findByRole('heading', { name: t('login.title') });
}

async function fillAndSubmit(login: string, password: string) {
  await userEvent.type(screen.getByLabelText(t('login.login')), login);
  await userEvent.type(screen.getByLabelText(t('login.password')), password);
  await userEvent.click(screen.getByRole('button', { name: t('login.submit') }));
}

beforeEach(() => {
  mockGuest();
});

describe('Login page', () => {
  it('asks for the login and the password', async () => {
    await openLoginPage();

    await userEvent.click(screen.getByRole('button', { name: t('login.submit') }));

    expect(await screen.findByText(t('login.validation.login'))).toBeInTheDocument();
    expect(screen.getByText(t('login.validation.password'))).toBeInTheDocument();
  });

  it('logs in and opens the dashboard', async () => {
    server.use(
      http.post(apiUrl('/sessions'), () => {
        mockLoggedIn();
        return new HttpResponse(null, { status: 204 });
      }),
    );
    await openLoginPage();

    await fillAndSubmit('jane_doe', 'Password123!');

    expect(await screen.findByText(t('login.success'))).toBeInTheDocument();
    expect(
      await screen.findByRole('button', { name: t('loggedLayout.logout') }),
    ).toBeInTheDocument();
  });

  it('shows the API message when the credentials are wrong', async () => {
    server.use(
      http.post(apiUrl('/sessions'), () =>
        HttpResponse.json({ error: 'Invalid login or password.' }, { status: 401 }),
      ),
    );
    await openLoginPage();

    await fillAndSubmit('jane_doe', 'Wrong123!');

    expect(await screen.findByText('Invalid login or password.')).toBeInTheDocument();
  });

  it('offers to log in with Google', async () => {
    await openLoginPage();

    expect(screen.getByRole('link', { name: t('oauth.google') })).toHaveAttribute(
      'href',
      apiUrl('/auth/google'),
    );
    expect(screen.queryByText(t('oauth.error'))).not.toBeInTheDocument();
  });

  it('warns when the login with Google fails', async () => {
    await openLoginPage('/login?error=oauth');

    expect(screen.getByText(t('oauth.error'))).toBeInTheDocument();
  });

  it('warns when the server cannot be reached', async () => {
    server.use(http.post(apiUrl('/sessions'), () => HttpResponse.error()));
    await openLoginPage();

    await fillAndSubmit('jane_doe', 'Password123!');

    expect(await screen.findByText(t('api.unreachable'))).toBeInTheDocument();
  });
});
