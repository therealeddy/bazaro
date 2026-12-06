import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { ThemeScript } from '../../../../src';

const STORAGE_KEY = 'test-theme';

function runThemeScript() {
  const { container } = render(<ThemeScript storageKey={STORAGE_KEY} />);
  const script = container.querySelector('script')?.textContent ?? '';

  new Function(script)();
}

beforeEach(() => {
  delete document.documentElement.dataset.theme;
  localStorage.clear();
});

describe('ThemeScript', () => {
  it('applies the light theme when it was saved', () => {
    localStorage.setItem(STORAGE_KEY, 'light');

    runThemeScript();

    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('keeps the dark theme when it was saved', () => {
    localStorage.setItem(STORAGE_KEY, 'dark');

    runThemeScript();

    expect(document.documentElement.dataset.theme).toBeUndefined();
  });

  it('keeps the dark theme when nothing was saved', () => {
    runThemeScript();

    expect(document.documentElement.dataset.theme).toBeUndefined();
  });
});
