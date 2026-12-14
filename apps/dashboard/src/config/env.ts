import { z } from 'zod';

const schema = z.object({
  VITE_API_URL: z.url(),
});

const result = schema.safeParse({
  VITE_API_URL: import.meta.env.VITE_API_URL,
});

if (!result.success) {
  throw new Error(
    `Invalid environment variables (see apps/dashboard/.env.example):\n${z.prettifyError(result.error)}`,
  );
}

export const env = result.data;
