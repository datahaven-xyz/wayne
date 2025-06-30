import type { MetadataRoute } from 'next';

// ts-unused-exports:disable-next-line
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Data Haven Wayne dapp',
    short_name: 'DataHaven',
    description: 'Data Haven Wayne dapp',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
