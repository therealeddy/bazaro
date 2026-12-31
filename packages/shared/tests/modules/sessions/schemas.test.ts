import { describe, expect, it } from 'vitest';

import { createSessionSchema } from '../../../src/modules';

describe('createSessionSchema', () => {
  it('trims and lowercases the login', () => {
    const result = createSessionSchema.parse({ login: '  Jane_Doe ', password: 'secret' });

    expect(result).toEqual({ login: 'jane_doe', password: 'secret' });
  });

  it('refuses an empty login or password', () => {
    const result = createSessionSchema.safeParse({ login: ' ', password: '' });

    expect(result.error?.issues.map(({ path }) => path.join('.'))).toEqual(['login', 'password']);
  });
});
