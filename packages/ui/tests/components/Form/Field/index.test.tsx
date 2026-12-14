import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { FormField, Input } from '../../../../src';

describe('FormField', () => {
  it('links the label to the field', () => {
    render(
      <FormField label="Nickname">
        <Input />
      </FormField>,
    );

    expect(screen.getByRole('textbox', { name: 'Nickname' })).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('describes the field with the hint', () => {
    render(
      <FormField label="Nickname" hint="At least 3 characters">
        <Input />
      </FormField>,
    );

    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('At least 3 characters');
  });

  it('shows the error in place of the hint', () => {
    render(
      <FormField label="Nickname" hint="At least 3 characters" error="Nickname already in use">
        <Input />
      </FormField>,
    );

    const input = screen.getByRole('textbox');

    expect(screen.getByRole('alert')).toHaveTextContent('Nickname already in use');
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription('Nickname already in use');
    expect(screen.queryByText('At least 3 characters')).not.toBeInTheDocument();
  });
});
