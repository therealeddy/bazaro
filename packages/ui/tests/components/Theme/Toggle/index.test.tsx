import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';

import { ThemeToggle } from '../../../../src';

const STORAGE_KEY = 'test-theme';

beforeEach(() => {
  delete document.documentElement.dataset.theme;
  localStorage.clear();
});

describe('ThemeToggle', () => {
  it('is labeled by the label prop', () => {
    render(<ThemeToggle label="Switch theme" />);

    expect(screen.getByRole('button', { name: 'Switch theme' })).toBeInTheDocument();
  });

  it('switches between the light and the dark theme', async () => {
    render(<ThemeToggle label="Switch theme" />);
    const toggle = screen.getByRole('button', { name: 'Switch theme' });

    await userEvent.click(toggle);
    expect(document.documentElement.dataset.theme).toBe('light');

    await userEvent.click(toggle);
    expect(document.documentElement.dataset.theme).toBeUndefined();
  });

  it('saves the chosen theme when a storage key is given', async () => {
    render(<ThemeToggle label="Switch theme" storageKey={STORAGE_KEY} />);
    const toggle = screen.getByRole('button', { name: 'Switch theme' });

    await userEvent.click(toggle);
    expect(localStorage.getItem(STORAGE_KEY)).toBe('light');

    await userEvent.click(toggle);
    expect(localStorage.getItem(STORAGE_KEY)).toBe('dark');
  });

  it('saves nothing without a storage key', async () => {
    render(<ThemeToggle label="Switch theme" />);

    await userEvent.click(screen.getByRole('button', { name: 'Switch theme' }));

    expect(localStorage).toHaveLength(0);
  });
});
