import { mainHeaders } from '@/config/securityHeaders';
import type { NextConfig } from 'next';
/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import { env } from './src/env.js';

console.log('* env.SOURCE_MAPS_ENABLED =', env.SOURCE_MAPS_ENABLED);

const nextConfig: NextConfig = {
  experimental: {
    reactCompiler: true,
  },
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: mainHeaders,
      },
    ];
  },
  turbopack: {},
  // commented out for now, because using TURBO
  // webpack: (config) => {
  //   // Reown AppKit related dependencies
  //   config.externals.push('pino-pretty', 'lokijs', 'encoding');
  //   return config;
  // },
};

export default nextConfig;
