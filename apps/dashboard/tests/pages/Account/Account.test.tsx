import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { User } from '@bazaro/shared/modules';

import { I18nProvider } from '../../../src/i18n';
import { AccountPage } from '../../../src/pages';
import { currentUserQuery } from '../../../src/services';
import { apiUrl, currentUser, mockLoggedIn, renderApp, server, t } from '../../helpers';

const newPassword = 'NewPassword123!';

async function openAccountPage(user: User = currentUser, search = '') {
  mockLoggedIn(user);
  await renderApp(`/settings/account${search}`);
  await screen.findByRole('heading', { level: 1, name: t('account.title') });
}

function getSection(title: string) {
  return screen.getByRole('region', { name: title });
}

function mockProfileUpdate() {
  const requests: unknown[] = [];

  server.use(
    http.patch(apiUrl('/users/me'), async ({ request }) => {
      const profile = (await request.json()) as Partial<User>;
      requests.push(profile);
      return HttpResponse.json({ ...currentUser, ...profile });
    }),
  );

  return requests;
}

function countCurrentUserRequests(user: User = currentUser) {
  const counter = { requests: 0 };

  server.use(
    http.get(apiUrl('/users/me'), () => {
      counter.requests += 1;
      return HttpResponse.json(user);
    }),
  );

  return counter;
}

describe('Account page', () => {
  it('shows nothing without a logged in user', () => {
    const queryClient = new QueryClient();
    queryClient.setQueryData(currentUserQuery.queryKey, null);

    const { container } = render(
      <QueryClientProvider client={queryClient}>
        <I18nProvider>
          <AccountPage />
        </I18nProvider>
      </QueryClientProvider>,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('shows the title of the page', async () => {
    await openAccountPage();

    expect(document.title).toBe(`${t('account.title')} · Bazaro`);
    expect(screen.getByText(t('account.description'))).toBeInTheDocument();
  });

  describe('profile picture', () => {
    function getOption(label: string) {
      return within(getSection(t('account.profilePicture.title'))).getByRole('radio', {
        name: label,
      });
    }

    async function save() {
      await userEvent.click(
        within(getSection(t('account.profilePicture.title'))).getByRole('button', {
          name: t('account.save'),
        }),
      );
    }

    it('starts with the saved avatar selected', async () => {
      await openAccountPage({ ...currentUser, avatar: 'fox' });

      expect(getOption(t('account.profilePicture.avatars.fox'))).toBeChecked();
      expect(getOption(t('account.profilePicture.initials'))).not.toBeChecked();
    });

    it('saves the chosen avatar', async () => {
      const requests = mockProfileUpdate();
      await openAccountPage();
      expect(getOption(t('account.profilePicture.initials'))).toBeChecked();

      await userEvent.click(getOption(t('account.profilePicture.avatars.cat')));
      await save();

      expect(await screen.findByText(t('account.saved'))).toBeInTheDocument();
      expect(requests).toEqual([{ avatar: 'cat' }]);
    });

    it('goes back to the initials', async () => {
      const requests = mockProfileUpdate();
      await openAccountPage({ ...currentUser, avatar: 'owl' });

      await userEvent.click(getOption(t('account.profilePicture.initials')));
      await save();

      expect(await screen.findByText(t('account.saved'))).toBeInTheDocument();
      expect(requests).toEqual([{ avatar: null }]);
    });
  });

  describe('profile', () => {
    function getField(label: string) {
      return within(getSection(t('account.profile.title'))).getByLabelText(label);
    }

    async function save() {
      await userEvent.click(
        within(getSection(t('account.profile.title'))).getByRole('button', {
          name: t('account.save'),
        }),
      );
    }

    it('starts with the current name and nickname', async () => {
      await openAccountPage();

      expect(getField(t('account.profile.name'))).toHaveValue(currentUser.name);
      expect(getField(t('account.profile.nickname'))).toHaveValue(currentUser.nickname);
    });

    it('explains the fields that are not valid', async () => {
      await openAccountPage();

      await userEvent.clear(getField(t('account.profile.name')));
      await userEvent.clear(getField(t('account.profile.nickname')));
      await userEvent.type(getField(t('account.profile.nickname')), 'No');
      await save();

      expect(await screen.findByText(t('account.profile.validation.name'))).toBeInTheDocument();
      expect(screen.getByText(t('account.profile.validation.nickname'))).toBeInTheDocument();
    });

    it('saves the new name and nickname', async () => {
      const requests = mockProfileUpdate();
      await openAccountPage();

      await userEvent.clear(getField(t('account.profile.name')));
      await userEvent.type(getField(t('account.profile.name')), 'Janet Doe');
      await userEvent.clear(getField(t('account.profile.nickname')));
      await userEvent.type(getField(t('account.profile.nickname')), 'janet');
      await save();

      expect(await screen.findByText(t('account.saved'))).toBeInTheDocument();
      expect(requests).toEqual([{ name: 'Janet Doe', nickname: 'janet' }]);
      expect(screen.getByRole('link', { name: /Janet Doe/ })).toBeInTheDocument();
    });

    it('shows the API message next to the nickname already in use', async () => {
      server.use(
        http.patch(apiUrl('/users/me'), () =>
          HttpResponse.json(
            { error: 'This nickname is taken.', fields: { nickname: 'Pick another nickname.' } },
            { status: 409 },
          ),
        ),
      );
      await openAccountPage();

      await userEvent.clear(getField(t('account.profile.nickname')));
      await userEvent.type(getField(t('account.profile.nickname')), 'taken');
      await save();

      expect(await screen.findByText('Pick another nickname.')).toBeInTheDocument();
      expect(getField(t('account.profile.nickname'))).toHaveFocus();
    });
  });

  describe('email', () => {
    it('shows the email without letting it change', async () => {
      await openAccountPage();
      const email = within(getSection(t('account.email.title'))).getByLabelText(
        t('account.email.label'),
      );

      expect(email).toHaveValue(currentUser.email);
      expect(email).toHaveAttribute('readonly');
      expect(screen.getByText(t('account.email.readOnlyHint'))).toBeInTheDocument();
    });
  });

  describe('password', () => {
    function getField(label: string) {
      return within(getSection(t('account.password.title'))).getByLabelText(label);
    }

    function getSubmit(label: string) {
      return within(getSection(t('account.password.title'))).getByRole('button', {
        name: label,
      });
    }

    it('explains the fields that are not valid', async () => {
      await openAccountPage();

      await userEvent.click(getSubmit(t('account.password.submit')));

      expect(
        await screen.findByText(t('account.password.validation.currentPassword')),
      ).toBeInTheDocument();
      expect(screen.getByText(t('account.password.validation.newPassword'))).toBeInTheDocument();
    });

    it('asks to repeat the same new password', async () => {
      await openAccountPage();

      await userEvent.type(getField(t('account.password.current')), 'Current123!');
      await userEvent.type(getField(t('account.password.new')), newPassword);
      await userEvent.type(getField(t('account.password.confirmation')), 'Different123!');
      await userEvent.click(getSubmit(t('account.password.submit')));

      expect(
        await screen.findByText(t('account.password.validation.newPasswordConfirmation')),
      ).toBeInTheDocument();
    });

    it('changes the password and clears the fields', async () => {
      let sentPassword: unknown;
      server.use(
        http.put(apiUrl('/users/me/password'), async ({ request }) => {
          sentPassword = await request.json();
          return new HttpResponse(null, { status: 204 });
        }),
      );
      await openAccountPage();
      const currentUserRequests = countCurrentUserRequests();

      await userEvent.type(getField(t('account.password.current')), 'Current123!');
      await userEvent.type(getField(t('account.password.new')), newPassword);
      await userEvent.type(getField(t('account.password.confirmation')), newPassword);
      await userEvent.click(getSubmit(t('account.password.submit')));

      expect(await screen.findByText(t('account.password.changed'))).toBeInTheDocument();
      expect(sentPassword).toEqual({
        currentPassword: 'Current123!',
        newPassword,
        newPasswordConfirmation: newPassword,
      });
      expect(getField(t('account.password.current'))).toHaveValue('');
      expect(getField(t('account.password.new'))).toHaveValue('');
      await vi.waitFor(() => expect(currentUserRequests.requests).toBe(1));
    });

    it('shows the API message next to a wrong current password', async () => {
      server.use(
        http.put(apiUrl('/users/me/password'), () =>
          HttpResponse.json(
            { error: 'Wrong password.', fields: { currentPassword: 'The password is wrong.' } },
            { status: 400 },
          ),
        ),
      );
      await openAccountPage();

      await userEvent.type(getField(t('account.password.current')), 'Wrong123!');
      await userEvent.type(getField(t('account.password.new')), newPassword);
      await userEvent.type(getField(t('account.password.confirmation')), newPassword);
      await userEvent.click(getSubmit(t('account.password.submit')));

      expect(await screen.findByText('The password is wrong.')).toBeInTheDocument();
      expect(getField(t('account.password.current'))).toHaveFocus();
    });

    it('creates a password for an account without one', async () => {
      let sentPassword: unknown;
      server.use(
        http.put(apiUrl('/users/me/password'), async ({ request }) => {
          sentPassword = await request.json();
          return new HttpResponse(null, { status: 204 });
        }),
      );
      await openAccountPage({ ...currentUser, hasPassword: false, providers: ['google'] });

      expect(screen.getByText(t('account.password.createDescription'))).toBeInTheDocument();
      expect(
        within(getSection(t('account.password.title'))).queryByLabelText(
          t('account.password.current'),
        ),
      ).not.toBeInTheDocument();

      await userEvent.type(getField(t('account.password.new')), newPassword);
      await userEvent.type(getField(t('account.password.confirmation')), newPassword);
      await userEvent.click(getSubmit(t('account.password.create')));

      expect(await screen.findByText(t('account.password.created'))).toBeInTheDocument();
      expect(sentPassword).toEqual({ newPassword, newPasswordConfirmation: newPassword });
    });
  });

  describe('connected accounts', () => {
    function getSectionButton(label: string) {
      return within(getSection(t('account.connectedAccounts.title'))).getByRole('button', {
        name: label,
      });
    }

    function stubLocationAssign() {
      const location = window.location;
      const assign = vi.fn();

      vi.stubGlobal(
        'location',
        new Proxy(
          {},
          {
            get: (_target, property) => {
              if (property === 'assign') return assign;
              const value: unknown = Reflect.get(location, property, location);
              return typeof value === 'function' ? value.bind(location) : value;
            },
          },
        ),
      );

      return assign;
    }

    afterEach(() => {
      vi.unstubAllGlobals();
    });

    it('connects the Google account after checking the session', async () => {
      const assign = stubLocationAssign();
      await openAccountPage();
      const currentUserRequests = countCurrentUserRequests();

      expect(screen.getByText(t('account.connectedAccounts.notConnected'))).toBeInTheDocument();

      await userEvent.click(getSectionButton(t('account.connectedAccounts.connect')));

      await vi.waitFor(() => expect(assign).toHaveBeenCalledWith(apiUrl('/auth/google/link')));
      expect(currentUserRequests.requests).toBe(1);
    });

    it('sends to the login page when the session is over before connecting', async () => {
      const assign = stubLocationAssign();
      await openAccountPage();
      server.use(
        http.get(apiUrl('/users/me'), () => HttpResponse.json({}, { status: 401 })),
        http.post(apiUrl('/sessions/refresh'), () => HttpResponse.json({}, { status: 401 })),
      );

      await userEvent.click(getSectionButton(t('account.connectedAccounts.connect')));

      expect(await screen.findByRole('heading', { name: t('login.title') })).toBeInTheDocument();
      expect(assign).not.toHaveBeenCalled();
    });

    it('disconnects the Google account', async () => {
      let unlinked = false;
      server.use(
        http.delete(apiUrl('/auth/google'), () => {
          unlinked = true;
          return new HttpResponse(null, { status: 204 });
        }),
      );
      await openAccountPage({ ...currentUser, providers: ['google'] });
      countCurrentUserRequests();

      expect(screen.getByText(t('account.connectedAccounts.connected'))).toBeInTheDocument();

      await userEvent.click(getSectionButton(t('account.connectedAccounts.disconnect')));

      expect(await screen.findByText(t('account.connectedAccounts.unlinked'))).toBeInTheDocument();
      expect(unlinked).toBe(true);
      expect(
        await within(getSection(t('account.connectedAccounts.title'))).findByRole('button', {
          name: t('account.connectedAccounts.connect'),
        }),
      ).toBeInTheDocument();
    });

    it('does not let an account without a password disconnect', async () => {
      await openAccountPage({ ...currentUser, hasPassword: false, providers: ['google'] });

      expect(getSectionButton(t('account.connectedAccounts.disconnect'))).toBeDisabled();
      expect(screen.getByText(t('account.connectedAccounts.passwordRequired'))).toBeInTheDocument();
    });

    it.each([
      ['linked', t('account.connectedAccounts.linked')],
      ['accountInUse', t('account.connectedAccounts.linkErrors.accountInUse')],
      ['failed', t('account.connectedAccounts.linkErrors.failed')],
    ])('tells the result %s when coming back from Google', async (result, message) => {
      await openAccountPage(currentUser, `?google=${result}`);

      expect(await screen.findByText(message)).toBeInTheDocument();
      expect(window.location.search).toBe('');
    });
  });

  describe('delete account', () => {
    async function openDialog() {
      await userEvent.click(
        within(getSection(t('account.deleteAccount.title'))).getByRole('button', {
          name: t('account.deleteAccount.submit'),
        }),
      );

      return screen.getByRole('dialog', { name: t('account.deleteAccount.dialogTitle') });
    }

    function getConfirmation(dialog: HTMLElement) {
      return within(dialog).getByLabelText(
        t('account.deleteAccount.confirmLabel', { nickname: currentUser.nickname }),
      );
    }

    function getConfirm(dialog: HTMLElement) {
      return within(dialog).getByRole('button', { name: t('account.deleteAccount.confirm') });
    }

    it('only deletes after typing the nickname', async () => {
      let deleted = false;
      server.use(
        http.delete(apiUrl('/users/me'), () => {
          deleted = true;
          return new HttpResponse(null, { status: 204 });
        }),
      );
      await openAccountPage();
      const dialog = await openDialog();

      await userEvent.type(getConfirmation(dialog), 'jane');
      expect(getConfirm(dialog)).toBeDisabled();
      fireEvent.submit(getConfirmation(dialog));

      expect(deleted).toBe(false);
    });

    it('clears the confirmation when the dialog is closed', async () => {
      await openAccountPage();
      let dialog = await openDialog();
      await userEvent.type(getConfirmation(dialog), currentUser.nickname);

      await userEvent.click(within(dialog).getByRole('button', { name: t('account.cancel') }));
      dialog = await openDialog();

      expect(getConfirmation(dialog)).toHaveValue('');
    });

    it('deletes the account and goes to the login page', async () => {
      let deleted = false;
      server.use(
        http.delete(apiUrl('/users/me'), () => {
          deleted = true;
          return new HttpResponse(null, { status: 204 });
        }),
      );
      await openAccountPage();
      const dialog = await openDialog();

      await userEvent.type(getConfirmation(dialog), currentUser.nickname);
      await userEvent.click(getConfirm(dialog));

      expect(await screen.findByText(t('account.deleteAccount.deleted'))).toBeInTheDocument();
      expect(await screen.findByRole('heading', { name: t('login.title') })).toBeInTheDocument();
      expect(deleted).toBe(true);
    });

    it('keeps the account when the API fails', async () => {
      server.use(
        http.delete(apiUrl('/users/me'), () =>
          HttpResponse.json({ error: 'Something went wrong.' }, { status: 500 }),
        ),
      );
      await openAccountPage();
      const dialog = await openDialog();

      await userEvent.type(getConfirmation(dialog), currentUser.nickname);
      await userEvent.click(getConfirm(dialog));

      expect(await screen.findByText('Something went wrong.')).toBeInTheDocument();
      expect(dialog).toBeInTheDocument();
      expect(getConfirm(dialog)).toBeEnabled();
    });
  });
});
