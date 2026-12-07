import type { z } from 'zod';

import { ValidationError } from '../errors';
import type { ModuleName } from '../i18n';

export function validate<Schema extends z.ZodType>(
  module: ModuleName,
  schema: Schema,
  data: unknown,
): z.output<Schema> {
  const result = schema.safeParse(data);

  if (!result.success) {
    throw new ValidationError(module, result.error);
  }

  return result.data;
}
