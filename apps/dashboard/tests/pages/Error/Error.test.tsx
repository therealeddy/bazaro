import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { apiUrl, renderApp, server, t } from '../../helpers';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Error page', () => {
  it('reloads the page when asked to try again', async () => {
    const reload = vi.fn();
    vi.stubGlobal('location', { ...window.location, reload });
    server.use(
      http.get(apiUrl('/users/me'), () =>
        HttpResponse.json({ error: 'Something went wrong.' }, { status: 500 }),
      ),
    );
    await renderApp('/');

    await userEvent.click(await screen.findByRole('button', { name: t('errorPage.retry') }));

    expect(reload).toHaveBeenCalledOnce();
  });
});
