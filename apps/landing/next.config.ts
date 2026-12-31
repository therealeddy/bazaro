import './src/config/env';

import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

import { withMonitoring } from '@bazaro/monitoring/next/config';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  transpilePackages: ['@bazaro/shared', '@bazaro/ui'],
};

export default withMonitoring(withNextIntl(nextConfig), { project: 'bazaro-landing' });
