import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { mockLoggedIn, renderApp, t } from '../../helpers';

beforeEach(() => {
  mockLoggedIn();
});

describe('Dashboard page', () => {
  it('shows the page title', async () => {
    await renderApp('/');

    expect(
      await screen.findByRole('heading', { level: 1, name: t('dashboard.title') }),
    ).toBeInTheDocument();
  });
});
