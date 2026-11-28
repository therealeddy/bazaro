import { z } from 'zod';

const schema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url(),
  NEXT_PUBLIC_DASHBOARD_URL: z.url(),
  // Set by Vercel on every build: our dev deploy is a "preview", only main is "production".
  // Missing locally and in CI, where it counts as development.
  VERCEL_ENV: z.enum(['production', 'preview', 'development']).default('development'),
});

// Next only inlines a NEXT_PUBLIC_* value when it's read by its full name, so list each one.
const result = schema.safeParse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_DASHBOARD_URL: process.env.NEXT_PUBLIC_DASHBOARD_URL,
  VERCEL_ENV: process.env.VERCEL_ENV,
});

// Imported by next.config.ts, so `next dev` and `next build` stop right away when one is missing.
if (!result.success) {
  throw new Error(
    `Invalid environment variables (see apps/landing/.env.example):\n${z.prettifyError(result.error)}`,
  );
}

export const env = result.data;

// Only production gets indexed by search engines.
export const isProduction = env.VERCEL_ENV === 'production';
