import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { RequirementList } from '../../../../src';

describe('RequirementList', () => {
  it('tells which requirements are met', () => {
    render(
      <RequirementList
        metLabel="Met:"
        pendingLabel="Pending:"
        requirements={[
          { label: 'One number', isMet: true },
          { label: 'One symbol', isMet: false },
        ]}
      />,
    );

    const [number, symbol] = screen.getAllByRole('listitem');

    expect(number).toHaveTextContent('Met:One number');
    expect(symbol).toHaveTextContent('Pending:One symbol');
  });
});
