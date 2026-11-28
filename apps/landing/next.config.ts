import './src/config/env';

import type { NextConfig } from 'next';

import { withMonitoring } from '@bazaro/monitoring/next/config';

const nextConfig: NextConfig = {
  transpilePackages: ['@bazaro/ui'],
};

export default withMonitoring(nextConfig, { project: 'bazaro-landing' });
