import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { beforeEach, describe, expect, it } from 'vitest';

import { avatars } from '../../../src/assets';
import { apiUrl, currentUser, mockLoggedIn, renderApp, server, t } from '../../helpers';

async function openApp(path = '/') {
  await renderApp(path);
  await screen.findByRole('button', { name: t('loggedLayout.logout') });
}

function getNavigation() {
  return screen.getByRole('navigation', { name: t('loggedLayout.navigation') });
}

beforeEach(() => {
  mockLoggedIn();
});

describe('Logged layout', () => {
  it('shows the logged in user with the initials', async () => {
    await openApp();

    const userLink = screen.getByRole('link', { name: new RegExp(currentUser.name) });

    expect(userLink).toHaveTextContent(currentUser.email);
    expect(userLink).toHaveTextContent('JD');
    expect(within(userLink).queryByRole('img', { hidden: true })).not.toBeInTheDocument();
  });

  it('shows the chosen avatar of the user', async () => {
    mockLoggedIn({ ...currentUser, avatar: 'panda' });

    await openApp();

    const userLink = screen.getByRole('link', { name: new RegExp(currentUser.name) });

    expect(within(userLink).getByRole('presentation')).toHaveAttribute('src', avatars.panda);
  });

  it('logs out and goes back to the login page', async () => {
    let sessionDeleted = false;
    server.use(
      http.delete(apiUrl('/sessions'), () => {
        sessionDeleted = true;
        return new HttpResponse(null, { status: 204 });
      }),
    );
    await openApp();

    await userEvent.click(screen.getByRole('button', { name: t('loggedLayout.logout') }));

    expect(await screen.findByRole('heading', { name: t('login.title') })).toBeInTheDocument();
    expect(sessionDeleted).toBe(true);
  });

  it('opens the settings group of the current page', async () => {
    await openApp('/settings/account');

    const settings = within(getNavigation()).getByRole('button', {
      name: t('loggedLayout.items.settings'),
    });

    expect(settings).toHaveAttribute('aria-expanded', 'true');
    expect(
      within(getNavigation()).getByRole('link', { name: t('loggedLayout.items.account') }),
    ).toHaveAttribute('aria-current', 'page');
  });

  it('opens and closes a group of items', async () => {
    await openApp();
    const navigation = getNavigation();
    const settings = within(navigation).getByRole('button', {
      name: t('loggedLayout.items.settings'),
    });

    expect(settings).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(settings);

    expect(settings).toHaveAttribute('aria-expanded', 'true');
    expect(
      within(navigation).getByRole('link', { name: t('loggedLayout.items.preferences') }),
    ).toBeInTheDocument();

    await userEvent.click(settings);

    expect(
      within(navigation).queryByRole('link', { name: t('loggedLayout.items.preferences') }),
    ).not.toBeInTheDocument();
  });

  it('finds a nested item ignoring accents and case', async () => {
    await openApp();

    await userEvent.type(
      screen.getByRole('searchbox', { name: t('loggedLayout.search.label') }),
      'PREFERENCIAS',
    );

    const navigation = getNavigation();

    expect(
      within(navigation).getByRole('link', { name: t('loggedLayout.items.preferences') }),
    ).toBeInTheDocument();
    expect(
      within(navigation).queryByRole('link', { name: t('loggedLayout.items.home') }),
    ).not.toBeInTheDocument();
    expect(
      within(navigation).queryByRole('link', { name: t('loggedLayout.items.account') }),
    ).not.toBeInTheDocument();
  });

  it('shows every child when the group itself matches the search', async () => {
    await openApp();

    await userEvent.type(
      screen.getByRole('searchbox', { name: t('loggedLayout.search.label') }),
      'configura',
    );

    const navigation = getNavigation();

    expect(
      within(navigation).getByRole('link', { name: t('loggedLayout.items.account') }),
    ).toBeInTheDocument();
    expect(
      within(navigation).getByRole('link', { name: t('loggedLayout.items.preferences') }),
    ).toBeInTheDocument();
  });

  it('tells when the search finds nothing', async () => {
    await openApp();

    await userEvent.type(
      screen.getByRole('searchbox', { name: t('loggedLayout.search.label') }),
      '  xyz  ',
    );

    expect(screen.getByRole('status')).toHaveTextContent(
      t('loggedLayout.search.empty', { query: 'xyz' }),
    );
  });

  it('opens the menu and closes it with the close button', async () => {
    await openApp();
    const openMenu = screen.getByRole('button', { name: t('loggedLayout.openMenu') });

    await userEvent.click(openMenu);

    const drawer = screen.getByRole('dialog', { name: t('loggedLayout.navigation') });
    expect(openMenu).toHaveAttribute('aria-expanded', 'true');

    await userEvent.click(
      within(drawer).getByRole('button', { name: t('loggedLayout.closeMenu') }),
    );

    expect(
      screen.queryByRole('dialog', { name: t('loggedLayout.navigation') }),
    ).not.toBeInTheDocument();
  });

  it('closes the menu after following a link', async () => {
    await openApp();

    await userEvent.click(screen.getByRole('button', { name: t('loggedLayout.openMenu') }));
    const drawer = screen.getByRole('dialog', { name: t('loggedLayout.navigation') });

    await userEvent.click(
      within(drawer).getByRole('button', { name: t('loggedLayout.items.settings') }),
    );
    expect(drawer).toBeInTheDocument();

    await userEvent.click(
      within(drawer).getByRole('link', { name: t('loggedLayout.items.account') }),
    );

    expect(
      await screen.findByRole('heading', { level: 1, name: t('account.title') }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('dialog', { name: t('loggedLayout.navigation') }),
    ).not.toBeInTheDocument();
  });
});
