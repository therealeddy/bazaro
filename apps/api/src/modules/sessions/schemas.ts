import { z } from 'zod';

export const createSessionSchema = z.object({
  login: z.string().trim().toLowerCase().min(1),
  password: z.string().min(1),
});

export type CreateSessionInput = z.infer<typeof createSessionSchema>;
