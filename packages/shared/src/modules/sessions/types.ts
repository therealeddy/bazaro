import type { z } from 'zod';

import type { createSessionSchema } from './schemas';

export type CreateSessionInput = z.infer<typeof createSessionSchema>;
