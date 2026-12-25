import { describe, expect, it, vi } from 'vitest';

import { setFormErrors } from '../../../src/services/api/errors';

describe('setFormErrors', () => {
  it('leaves the form alone when the error did not come from the API', () => {
    const setError = vi.fn();

    setFormErrors(setError, new Error('Something broke'));

    expect(setError).not.toHaveBeenCalled();
  });
});
