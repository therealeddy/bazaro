import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Input } from '../../../../src';

function renderPasswordInput() {
  render(
    <Input aria-label="Password" isPassword showLabel="Show password" hideLabel="Hide password" />,
  );

  return screen.getByLabelText('Password');
}

describe('Input', () => {
  it('accepts typing and keeps the native type', async () => {
    render(<Input aria-label="Email" type="email" />);
    const input = screen.getByRole('textbox', { name: 'Email' });

    await userEvent.type(input, 'lorem@example.com');

    expect(input).toHaveValue('lorem@example.com');
    expect(input).toHaveAttribute('type', 'email');
  });

  it('has no visibility button when it is not a password', () => {
    render(<Input aria-label="Email" />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('hides the password by default', () => {
    expect(renderPasswordInput()).toHaveAttribute('type', 'password');
  });

  it('shows and hides the password without losing what was typed', async () => {
    const input = renderPasswordInput();
    await userEvent.type(input, 'secret');

    await userEvent.click(screen.getByRole('button', { name: 'Show password' }));
    expect(input).toHaveAttribute('type', 'text');

    await userEvent.click(screen.getByRole('button', { name: 'Hide password' }));
    expect(input).toHaveAttribute('type', 'password');
    expect(input).toHaveValue('secret');
  });

  it('does not submit the form when the visibility button is clicked', () => {
    renderPasswordInput();

    expect(screen.getByRole('button', { name: 'Show password' })).toHaveAttribute('type', 'button');
  });
});
