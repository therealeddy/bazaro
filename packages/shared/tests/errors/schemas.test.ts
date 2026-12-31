import { describe, expect, it } from 'vitest';

import { apiErrorResponseSchema } from '../../src/errors';

describe('apiErrorResponseSchema', () => {
  it('accepts an error with or without the invalid fields', () => {
    expect(apiErrorResponseSchema.safeParse({ error: 'Not found.' }).success).toBe(true);
    expect(
      apiErrorResponseSchema.safeParse({ error: 'Invalid.', fields: { name: 'Too short.' } })
        .success,
    ).toBe(true);
  });

  it('refuses an error without a message', () => {
    expect(apiErrorResponseSchema.safeParse({ fields: {} }).success).toBe(false);
  });
});
