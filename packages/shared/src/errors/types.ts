import type { z } from 'zod';

import type { apiErrorResponseSchema } from './schemas';

export type ApiErrorResponse = z.infer<typeof apiErrorResponseSchema>;
