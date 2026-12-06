import type { MetadataRoute } from 'next';

import { env, isIndexable } from '../config';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(isIndexable && { sitemap: `${env.NEXT_PUBLIC_SITE_URL}/sitemap.xml` }),
  };
}
