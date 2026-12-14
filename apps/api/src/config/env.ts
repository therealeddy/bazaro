import { z } from 'zod';

const schema = z.object({
  PORT: z.coerce.number().int().positive().default(3333),
  DATABASE_URL: z.url(),
  JWT_SECRET: z.string().min(32),
  DASHBOARD_URL: z.url(),
});

const result = schema.safeParse({
  PORT: process.env.PORT,
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_SECRET: process.env.JWT_SECRET,
  DASHBOARD_URL: process.env.DASHBOARD_URL,
});

if (!result.success) {
  throw new Error(
    `Invalid environment variables (see apps/api/.env.example):\n${z.prettifyError(result.error)}`,
  );
}

export const env = result.data;
