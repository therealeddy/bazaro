import { z } from 'zod';

const schema = z.object({
  PORT: z.coerce.number().int().positive().default(3333),
  API_URL: z.url(),
  DATABASE_URL: z.url(),
  JWT_SECRET: z.string().min(32),
  DASHBOARD_URL: z.url(),
  GOOGLE_CLIENT_ID: z.string().min(1),
  GOOGLE_CLIENT_SECRET: z.string().min(1),
  SWAGGER_USERNAME: z.string().min(1).optional(),
  SWAGGER_PASSWORD: z.string().min(1).optional(),
});

const result = schema.safeParse({
  PORT: process.env.PORT,
  API_URL: process.env.API_URL,
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_SECRET: process.env.JWT_SECRET,
  DASHBOARD_URL: process.env.DASHBOARD_URL,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
  SWAGGER_USERNAME: process.env.SWAGGER_USERNAME,
  SWAGGER_PASSWORD: process.env.SWAGGER_PASSWORD,
});

if (!result.success) {
  throw new Error(
    `Invalid environment variables (see apps/api/.env.example):\n${z.prettifyError(result.error)}`,
  );
}

export const env = result.data;
