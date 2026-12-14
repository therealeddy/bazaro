import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { FormField, getFieldDescriptionId, Input } from '../../../../src';

describe('FormField', () => {
  it('links the label to the field', () => {
    render(
      <FormField label="Nickname" htmlFor="nickname">
        <Input id="nickname" />
      </FormField>,
    );

    expect(screen.getByRole('textbox', { name: 'Nickname' })).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('describes the field with the hint', () => {
    render(
      <FormField label="Nickname" htmlFor="nickname" hint="At least 3 characters">
        <Input id="nickname" aria-describedby={getFieldDescriptionId('nickname')} />
      </FormField>,
    );

    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('At least 3 characters');
  });

  it('shows the error in place of the hint', () => {
    render(
      <FormField
        label="Nickname"
        htmlFor="nickname"
        hint="At least 3 characters"
        error="Nickname already in use"
      >
        <Input id="nickname" />
      </FormField>,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Nickname already in use');
    expect(screen.queryByText('At least 3 characters')).not.toBeInTheDocument();
  });
});
