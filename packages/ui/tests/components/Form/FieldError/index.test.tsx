import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { FieldError } from '../../../../src';

describe('FieldError', () => {
  it('announces the error message', () => {
    render(<FieldError>Email already in use</FieldError>);

    expect(screen.getByRole('alert')).toHaveTextContent('Email already in use');
  });

  it('renders nothing without a message', () => {
    const { container } = render(<FieldError />);

    expect(container).toBeEmptyDOMElement();
  });
});
