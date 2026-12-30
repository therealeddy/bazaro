import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { loadSavedTheme, ThemeScript } from '../../../../src';

const STORAGE_KEY = 'test-theme';

beforeEach(() => {
  delete document.documentElement.dataset.theme;
  localStorage.clear();
});

describe('loadSavedTheme', () => {
  it('applies the light theme when it was saved', () => {
    localStorage.setItem(STORAGE_KEY, 'light');

    loadSavedTheme(STORAGE_KEY);

    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('keeps the dark theme when it was saved', () => {
    localStorage.setItem(STORAGE_KEY, 'dark');

    loadSavedTheme(STORAGE_KEY);

    expect(document.documentElement.dataset.theme).toBeUndefined();
  });

  it('keeps the dark theme when nothing was saved', () => {
    loadSavedTheme(STORAGE_KEY);

    expect(document.documentElement.dataset.theme).toBeUndefined();
  });
});

describe('ThemeScript', () => {
  it('renders a script that applies the saved theme before the page shows', () => {
    localStorage.setItem(STORAGE_KEY, 'light');
    const { container } = render(<ThemeScript storageKey={STORAGE_KEY} />);
    const script = container.querySelector('script')?.textContent ?? '';

    new Function(script)();

    expect(document.documentElement.dataset.theme).toBe('light');
  });
});
