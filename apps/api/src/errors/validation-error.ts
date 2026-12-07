import type { ZodError } from 'zod';

import type { ModuleName } from '../i18n';

export class ValidationError extends Error {
  constructor(
    readonly module: ModuleName,
    readonly zodError: ZodError,
  ) {
    super(`Invalid ${module} fields`);
    this.name = 'ValidationError';
  }

  get invalidFields() {
    return this.zodError.issues.map((issue) => {
      const field = issue.path.join('.');

      return { field, messageKey: `${this.module}.validation.${field}` };
    });
  }
}
