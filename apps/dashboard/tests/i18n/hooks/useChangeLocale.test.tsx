import { renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { useChangeLocale } from '../../../src/i18n';
import { mockGuest, renderApp, t, tEnglish } from '../../helpers';

describe('useChangeLocale', () => {
  it('switches the app to the chosen language and remembers it', async () => {
    mockGuest();
    await renderApp('/login');
    await screen.findByRole('heading', { name: t('login.title') });

    await userEvent.click(screen.getByRole('button', { name: t('localeSwitcher.locales.en-US') }));

    expect(
      await screen.findByRole('heading', { name: tEnglish('login.title') }),
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en-US');
    expect(localStorage.getItem('@bazaro:locale')).toBe('en-US');
  });

  it('requires the I18nProvider', () => {
    expect(() => renderHook(() => useChangeLocale())).toThrow(
      'useChangeLocale must be used inside I18nProvider',
    );
  });
});
