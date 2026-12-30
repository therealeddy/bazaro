import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Drawer, DrawerClose } from '../../../src';

describe('Drawer', () => {
  it('shows nothing while closed', () => {
    render(
      <Drawer open={false} onOpenChange={() => {}} title="Main menu">
        <p>Content</p>
      </Drawer>,
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('names the drawer with the title and shows the content', () => {
    render(
      <Drawer open onOpenChange={() => {}} title="Main menu" className="lg:hidden">
        <p>Content</p>
      </Drawer>,
    );

    const drawer = screen.getByRole('dialog', { name: 'Main menu' });

    expect(drawer).toHaveClass('lg:hidden');
    expect(drawer).not.toHaveAttribute('aria-describedby');
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('asks to close from the close button', async () => {
    const onOpenChange = vi.fn();
    render(
      <Drawer open onOpenChange={onOpenChange} title="Main menu">
        <DrawerClose>Close</DrawerClose>
      </Drawer>,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Close' }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
