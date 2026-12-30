import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { storageKeys } from '../../../src/utils';
import { mockLoggedIn, renderApp, t, tEnglish } from '../../helpers';

async function openPreferencesPage() {
  await renderApp('/settings/preferences');
  await screen.findByRole('heading', { level: 1, name: t('preferences.title') });
}

beforeEach(() => {
  mockLoggedIn();
});

afterEach(() => {
  delete document.documentElement.dataset.theme;
});

describe('Preferences page', () => {
  it('switches between the dark and the light theme', async () => {
    await openPreferencesPage();
    const dark = screen.getByRole('radio', { name: t('preferences.theme.options.dark') });
    const light = screen.getByRole('radio', { name: t('preferences.theme.options.light') });

    expect(dark).toBeChecked();

    await userEvent.click(light);

    expect(light).toBeChecked();
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem(storageKeys.theme)).toBe('light');

    await userEvent.click(dark);

    expect(dark).toBeChecked();
    expect(document.documentElement.dataset.theme).toBeUndefined();
    expect(localStorage.getItem(storageKeys.theme)).toBe('dark');
  });

  it('starts with the light theme when it is the current one', async () => {
    document.documentElement.dataset.theme = 'light';

    await openPreferencesPage();

    expect(screen.getByRole('radio', { name: t('preferences.theme.options.light') })).toBeChecked();
  });

  it('changes the language of the dashboard', async () => {
    await openPreferencesPage();
    const portuguese = screen.getByRole('radio', { name: t('localeSwitcher.locales.pt-BR') });

    expect(portuguese).toBeChecked();

    await userEvent.click(screen.getByRole('radio', { name: t('localeSwitcher.locales.en-US') }));

    expect(
      await screen.findByRole('heading', { level: 1, name: tEnglish('preferences.title') }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('radio', { name: tEnglish('localeSwitcher.locales.en-US') }),
    ).toBeChecked();
    expect(localStorage.getItem(storageKeys.locale)).toBe('en-US');
  });
});
