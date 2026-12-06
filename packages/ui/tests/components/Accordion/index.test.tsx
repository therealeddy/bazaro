import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../../src';

function renderFaq() {
  render(
    <Accordion type="single" collapsible>
      <AccordionItem value="refund">
        <AccordionTrigger>Can I get a refund?</AccordionTrigger>
        <AccordionContent>Yes, within 7 days.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="cancel">
        <AccordionTrigger>Can I cancel anytime?</AccordionTrigger>
        <AccordionContent>Yes, with one click.</AccordionContent>
      </AccordionItem>
    </Accordion>,
  );
}

describe('Accordion', () => {
  it('starts with every answer closed', () => {
    renderFaq();

    expect(screen.getByRole('button', { name: 'Can I get a refund?' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(screen.queryByText('Yes, within 7 days.')).not.toBeInTheDocument();
  });

  it('opens the answer of the clicked question', async () => {
    renderFaq();

    await userEvent.click(screen.getByRole('button', { name: 'Can I get a refund?' }));

    expect(screen.getByRole('button', { name: 'Can I get a refund?' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(screen.getByText('Yes, within 7 days.')).toBeVisible();
  });

  it('closes the open answer when another question is opened', async () => {
    renderFaq();

    await userEvent.click(screen.getByRole('button', { name: 'Can I get a refund?' }));
    await userEvent.click(screen.getByRole('button', { name: 'Can I cancel anytime?' }));

    expect(screen.queryByText('Yes, within 7 days.')).not.toBeInTheDocument();
    expect(screen.getByText('Yes, with one click.')).toBeVisible();
  });

  it('can be opened with the keyboard', async () => {
    renderFaq();

    await userEvent.tab();
    await userEvent.keyboard('{Enter}');

    expect(screen.getByText('Yes, within 7 days.')).toBeVisible();
  });
});
