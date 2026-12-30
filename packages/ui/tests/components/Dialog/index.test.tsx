import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Dialog, DialogClose } from '../../../src';

describe('Dialog', () => {
  it('shows nothing while closed', () => {
    render(
      <Dialog open={false} onOpenChange={() => {}} title="Delete account">
        <p>Content</p>
      </Dialog>,
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows the title, the description and the content', () => {
    render(
      <Dialog
        open
        onOpenChange={() => {}}
        title="Delete account"
        description="This can't be undone."
      >
        <p>Content</p>
      </Dialog>,
    );

    const dialog = screen.getByRole('dialog', { name: 'Delete account' });

    expect(dialog).toHaveAccessibleDescription("This can't be undone.");
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('has no description when none is given', () => {
    render(
      <Dialog open onOpenChange={() => {}} title="Delete account">
        <p>Content</p>
      </Dialog>,
    );

    expect(screen.getByRole('dialog')).not.toHaveAttribute('aria-describedby');
  });

  it('asks to close from the close button', async () => {
    const onOpenChange = vi.fn();
    render(
      <Dialog open onOpenChange={onOpenChange} title="Delete account">
        <DialogClose>Cancel</DialogClose>
      </Dialog>,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
