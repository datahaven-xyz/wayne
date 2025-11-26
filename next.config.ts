import type { NextConfig } from 'next';
import { headers } from '@/config/headers/headers';

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  experimental: {},
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: headers,
      },
    ];
  },
  turbopack: {},
  // for REOWN AppKit
  webpack: (config) => {
    config.externals.push('pino-pretty', 'lokijs', 'encoding');
    return config;
  },
};

export default nextConfig;
