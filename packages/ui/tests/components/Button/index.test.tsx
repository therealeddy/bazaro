import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Button } from '../../../src';

describe('Button', () => {
  it('renders a button with its text', () => {
    render(<Button>Save</Button>);

    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);

    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('does not call onClick when disabled', async () => {
    const onClick = vi.fn();
    render(
      <Button onClick={onClick} disabled>
        Save
      </Button>,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(onClick).not.toHaveBeenCalled();
  });

  it('shows the spinner, keeps its name and blocks clicks while loading', async () => {
    const onClick = vi.fn();
    render(
      <Button onClick={onClick} isLoading>
        Save
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Save' });
    await userEvent.click(button);

    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button.querySelector('svg')).toBeInTheDocument();
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders the child element with the button styles when asChild is set', () => {
    render(
      <Button asChild variant="outline">
        <a href="/plans">See plans</a>
      </Button>,
    );

    const link = screen.getByRole('link', { name: 'See plans' });

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/plans');
    expect(link).toHaveClass('rounded-full', 'border-line');
  });

  it('lets a custom class override the variant class', () => {
    render(<Button className="h-20">Save</Button>);

    const button = screen.getByRole('button', { name: 'Save' });

    expect(button).toHaveClass('h-20');
    expect(button).not.toHaveClass('h-11');
  });
});
