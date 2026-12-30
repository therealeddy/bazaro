import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Divider } from '../../../src';

describe('Divider', () => {
  it('shows the text between the two lines', () => {
    render(<Divider>or</Divider>);

    expect(screen.getByRole('separator')).toHaveTextContent('or');
  });
});
