import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { ToastProvider, useToast } from '../../../src';

function ToastButtons() {
  const toast = useToast();

  return (
    <>
      <button onClick={() => toast.success('Account created', 'Now log in')}>success</button>
      <button onClick={() => toast.error('Something failed')}>error</button>
    </>
  );
}

function renderToasts() {
  render(
    <ToastProvider label="Notification" listLabel="Notifications" closeLabel="Close">
      <ToastButtons />
    </ToastProvider>,
  );
}

describe('ToastProvider', () => {
  it('shows the title and the description', async () => {
    renderToasts();

    await userEvent.click(screen.getByRole('button', { name: 'success' }));

    expect(screen.getByText('Account created')).toBeInTheDocument();
    expect(screen.getByText('Now log in')).toBeInTheDocument();
  });

  it('keeps the other toasts when one is closed', async () => {
    renderToasts();
    await userEvent.click(screen.getByRole('button', { name: 'success' }));
    await userEvent.click(screen.getByRole('button', { name: 'error' }));

    await userEvent.click(screen.getAllByRole('button', { name: 'Close' })[0]!);

    expect(screen.queryByText('Account created')).not.toBeInTheDocument();
    expect(screen.getByText('Something failed')).toBeInTheDocument();
  });

  it('requires the provider', () => {
    expect(() => render(<ToastButtons />)).toThrow('useToast must be used inside a ToastProvider');
  });
});
