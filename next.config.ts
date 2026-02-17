import type { NextConfig } from 'next';
import { headers } from '@/config/headers/headers';

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  serverExternalPackages: ['thread-stream'],
  experimental: {
    turbopackScopeHoisting: false,
  },
  // for REOWN AppKit
  webpack: (config) => {
    config.externals.push('pino-pretty', 'lokijs', 'encoding');
    return config;
  },
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: headers,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/:chainKey/buckets',
        destination: '/:chainKey',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
