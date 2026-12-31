import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { type Locale, locales } from '@bazaro/shared/i18n';

import { LocaleSwitcher } from '../../../../src';

const STORAGE_KEY = 'test-locale';

const commonProps = {
  label: 'Language',
  selectedLocale: 'pt-BR' as Locale,
  getLocaleLabel: (locale: Locale) => `Use ${locale}`,
};

beforeEach(() => {
  localStorage.clear();
});

describe('LocaleSwitcher', () => {
  describe('with onSelect', () => {
    it('renders a button for each locale and marks the selected one', () => {
      render(<LocaleSwitcher {...commonProps} onSelect={vi.fn()} />);

      expect(screen.getByRole('group', { name: 'Language' })).toBeInTheDocument();
      expect(screen.getAllByRole('button')).toHaveLength(locales.length);
      expect(screen.getByRole('button', { pressed: true })).toHaveAccessibleName('Use pt-BR');
    });

    it('calls onSelect and saves the locale when a storage key is given', async () => {
      const onSelect = vi.fn();
      render(<LocaleSwitcher {...commonProps} onSelect={onSelect} storageKey={STORAGE_KEY} />);

      await userEvent.click(screen.getByRole('button', { name: 'Use en-US' }));

      expect(onSelect).toHaveBeenCalledExactlyOnceWith('en-US');
      expect(localStorage.getItem(STORAGE_KEY)).toBe('en-US');
    });

    it('saves nothing without a storage key', async () => {
      render(<LocaleSwitcher {...commonProps} onSelect={vi.fn()} />);

      await userEvent.click(screen.getByRole('button', { name: 'Use en-US' }));

      expect(localStorage).toHaveLength(0);
    });
  });

  describe('with getHref', () => {
    it('renders a link to each locale and marks the current one', () => {
      render(<LocaleSwitcher {...commonProps} getHref={(locale) => `/${locale}`} />);

      const link = screen.getByRole('link', { name: 'Use en-US' });

      expect(screen.getByRole('navigation', { name: 'Language' })).toBeInTheDocument();
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
      expect(link).toHaveAttribute('href', '/en-US');
      expect(link).toHaveAttribute('hreflang', 'en-US');
      expect(link).not.toHaveAttribute('aria-current');
      expect(screen.getByRole('link', { name: 'Use pt-BR' })).toHaveAttribute(
        'aria-current',
        'true',
      );
    });
  });
});
