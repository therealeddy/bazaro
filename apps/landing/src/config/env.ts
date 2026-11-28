import { z } from 'zod';

const schema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url(),
  NEXT_PUBLIC_DASHBOARD_URL: z.url(),
  VERCEL_ENV: z.enum(['production', 'preview', 'development']).default('development'),
});

const result = schema.safeParse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_DASHBOARD_URL: process.env.NEXT_PUBLIC_DASHBOARD_URL,
  VERCEL_ENV: process.env.VERCEL_ENV,
});

if (!result.success) {
  throw new Error(
    `Invalid environment variables (see apps/landing/.env.example):\n${z.prettifyError(result.error)}`,
  );
}

export const env = result.data;

export const isProduction = env.VERCEL_ENV === 'production';
