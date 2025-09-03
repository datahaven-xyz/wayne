import type { NextConfig } from 'next';
import { headers } from '@/config/securityHeaders';

const nextConfig: NextConfig = {
  experimental: {
    reactCompiler: true,
  },
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: headers,
      },
    ];
  },
  // turbopack: {}, // Disabled to use webpack for WASM support
  // for REOWN AppKit
  webpack: (config) => {
    config.externals.push('pino-pretty', 'lokijs', 'encoding');

    // Handle WASM modules from @storagehub-sdk
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
    };

    // Configure WASM file handling
    config.module.rules.push({
      test: /\.wasm$/,
      type: 'asset/resource',
    });

    // Add resolve alias for WASM files
    config.resolve.alias = {
      ...config.resolve.alias,
      'storagehub_wasm_bg.wasm': require.resolve(
        '@storagehub-sdk/core/wasm/pkg/storagehub_wasm_bg.wasm',
      ),
    };

    return config;
  },
};

export default nextConfig;
