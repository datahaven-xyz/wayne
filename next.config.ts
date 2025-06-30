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
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/sw.js',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/javascript; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self'",
          },
        ],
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
