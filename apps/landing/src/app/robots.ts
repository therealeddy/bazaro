import type { MetadataRoute } from 'next';

import { env, isProduction } from '../config/env';

// dev.usebazaro.com must not show up on Google next to the real site.
export default function robots(): MetadataRoute.Robots {
  if (!isProduction) return { rules: { userAgent: '*', disallow: '/' } };

  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${env.NEXT_PUBLIC_SITE_URL}/sitemap.xml`,
  };
}
