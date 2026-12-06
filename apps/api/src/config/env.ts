import { z } from 'zod';

const schema = z.object({
  PORT: z.coerce.number().int().positive().default(3333),
  DATABASE_URL: z.url(),
});

const result = schema.safeParse({
  PORT: process.env.PORT,
  DATABASE_URL: process.env.DATABASE_URL,
});

if (!result.success) {
  throw new Error(
    `Invalid environment variables (see apps/api/.env.example):\n${z.prettifyError(result.error)}`,
  );
}

export const env = result.data;
