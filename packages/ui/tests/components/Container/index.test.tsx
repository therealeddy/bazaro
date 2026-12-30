import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Container } from '../../../src';

describe('Container', () => {
  it('centers the content with the page width', () => {
    render(<Container>Content</Container>);

    expect(screen.getByText('Content')).toHaveClass('mx-auto', 'max-w-6xl');
  });

  it('accepts extra classes', () => {
    render(<Container className="py-10">Content</Container>);

    expect(screen.getByText('Content')).toHaveClass('mx-auto', 'py-10');
  });
});
