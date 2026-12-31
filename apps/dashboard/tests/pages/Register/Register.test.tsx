import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { beforeEach, describe, expect, it } from 'vitest';

import { apiUrl, currentUser, mockGuest, renderApp, server, t } from '../../helpers';

const newAccount = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  nickname: 'jane_doe',
  password: 'Password123!',
};

async function openRegisterPage() {
  await renderApp('/register');
  await screen.findByRole('heading', { name: t('register.title') });
}

async function typeInto(label: string, value: string) {
  await userEvent.type(screen.getByLabelText(label), value);
}

async function fillAccount(passwordConfirmation = newAccount.password) {
  await typeInto(t('register.name'), newAccount.name);
  await typeInto(t('register.email'), newAccount.email);
  await typeInto(t('register.nickname'), newAccount.nickname);
  await typeInto(t('register.password'), newAccount.password);
  await typeInto(t('register.passwordConfirmation'), passwordConfirmation);
}

async function submit() {
  await userEvent.click(screen.getByRole('button', { name: t('register.submit') }));
}

function getRequirement(rule: 'length' | 'uppercase' | 'lowercase' | 'number' | 'special') {
  return screen.getByText(t(`register.passwordRequirements.rules.${rule}`)).closest('li');
}

beforeEach(() => {
  mockGuest();
});

describe('Register page', () => {
  it('offers to sign up with Google', async () => {
    await openRegisterPage();

    expect(screen.getByRole('link', { name: t('oauth.google') })).toHaveAttribute(
      'href',
      apiUrl('/auth/google'),
    );
  });

  it('explains every field that is missing', async () => {
    await openRegisterPage();

    await submit();

    expect(await screen.findByText(t('register.validation.name'))).toBeInTheDocument();
    expect(screen.getByText(t('register.validation.email'))).toBeInTheDocument();
    expect(screen.getByText(t('register.validation.nickname'))).toBeInTheDocument();
    expect(screen.getByText(t('register.validation.password'))).toBeInTheDocument();
  });

  it('marks the password requirements as they are met', async () => {
    await openRegisterPage();

    await typeInto(t('register.password'), 'abc1');

    const met = t('register.passwordRequirements.met');
    const pending = t('register.passwordRequirements.pending');
    expect(getRequirement('lowercase')).toHaveTextContent(met);
    expect(getRequirement('number')).toHaveTextContent(met);
    expect(getRequirement('uppercase')).toHaveTextContent(pending);
    expect(getRequirement('special')).toHaveTextContent(pending);
    expect(getRequirement('length')).toHaveTextContent(pending);
  });

  it('asks to repeat the same password', async () => {
    await openRegisterPage();
    await fillAccount('Different123!');

    await submit();

    expect(
      await screen.findByText(t('register.validation.passwordConfirmation')),
    ).toBeInTheDocument();
  });

  it('creates the account and sends to the login page', async () => {
    let sentAccount: unknown;
    server.use(
      http.post(apiUrl('/users'), async ({ request }) => {
        sentAccount = await request.json();
        return HttpResponse.json(currentUser, { status: 201 });
      }),
    );
    await openRegisterPage();
    await fillAccount();

    await submit();

    expect(await screen.findByText(t('register.success.title'))).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: t('login.title') })).toBeInTheDocument();
    expect(sentAccount).toEqual({ ...newAccount, passwordConfirmation: newAccount.password });
  });

  it('shows the API message next to the field that is already in use', async () => {
    server.use(
      http.post(apiUrl('/users'), () =>
        HttpResponse.json(
          {
            error: 'This e-mail is already in use.',
            fields: { email: 'Use another e-mail.' },
          },
          { status: 409 },
        ),
      ),
    );
    await openRegisterPage();
    await fillAccount();

    await submit();

    expect(await screen.findByText('Use another e-mail.')).toBeInTheDocument();
    expect(screen.getByLabelText(t('register.email'))).toHaveFocus();
  });
});
