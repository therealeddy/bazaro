import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Logo, LogoMark } from '../../../src';

function getCutout(container: HTMLElement) {
  return container.querySelector('g');
}

describe('Logo', () => {
  it('shows the brand name next to the mark', () => {
    const { container } = render(<Logo />);

    expect(screen.getByText('bazaro')).toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden');
  });
});

describe('LogoMark', () => {
  it('cuts the arrow out with the background color by default', () => {
    const { container } = render(<LogoMark />);

    expect(getCutout(container)).toHaveAttribute('stroke', 'var(--color-bg)');
  });

  it('accepts another cutout color', () => {
    const { container } = render(<LogoMark cutoutColor="var(--color-primary)" />);

    expect(getCutout(container)).toHaveAttribute('stroke', 'var(--color-primary)');
  });
});
