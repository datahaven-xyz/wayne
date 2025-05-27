const walletConnectReown = [
  'https://verify.walletconnect.org',
  'https://verify.walletconnect.com',
  'https://rpc.walletconnect.com',
  'https://rpc.walletconnect.org',
  'https://explorer-api.walletconnect.com',
  'https://explorer-api.walletconnect.org',
  'https://secure.walletconnect.org',
  'https://secure.walletconnect.com',
  'https://registry.walletconnect.com',
  'https://pulse.walletconnect.org',
  'wss://*.bridge.walletconnect.org',
  'wss://relay.walletconnect.com',
  'wss://relay.walletconnect.org',
  'wss://rpc.walletconnect.com',
  'wss://rpc.walletconnect.org',
  'https://api.web3modal.org',
];

const connectSrcUrls = [
  'wss://*.moonbeam.network',
  'wss://*.moondev.network',
  'wss://*.ol-infra.network',
  'https://www.google.com/recaptcha/',
  ...walletConnectReown,
];

const frameAncestorsUrls = [
  'https://verify.walletconnect.org',
  'https://verify.walletconnect.com',
];

// walletconnect

const frameSrcUrls = [
  'https://verify.walletconnect.org',
  'https://verify.walletconnect.com',
  'https://www.google.com',
  'https://www.gstatic.com',
];

const scriptSrcUrls = ['https://www.google.com', 'https://www.gstatic.com'];

const styleSrcUrls = ['https://fonts.googleapis.com'];

const fontSrcUrls = [
  'https://fonts.googleapis.com',
  'https://fonts.gstatic.com',
];

const imgSrcUrls = [
  'https://explorer-api.walletconnect.com',
  'favicon.ico',
  'https://avatars.githubusercontent.com', // REOWN
];

const frameSrc = [...walletConnectReown].join(' ');

export function getContentSecurityPolicy(nonce: string) {
  return [
    'upgrade-insecure-requests',
    `frame-ancestors 'self' ${frameAncestorsUrls.join(' ')}`,
    `frame-src 'self' ${frameSrcUrls.join(' ')}`,
    `connect-src 'self' ${connectSrcUrls.join(' ')}`,
    "default-src 'none'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' ${scriptSrcUrls.join(' ')}`,
    `style-src 'self' 'unsafe-inline' ${styleSrcUrls.join(' ')}`,
    `img-src 'self' blob: data: ${imgSrcUrls.join(' ')}`,
    "base-uri 'none'",
    "object-src 'none'",
    "form-action 'self'",
    "manifest-src 'self'",
    `font-src 'self' ${fontSrcUrls.join(' ')}`,
    "worker-src 'self' blob:",
    '', // to add ;
  ]
    .join('; ')
    .trim();
}

export const mainHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains; preload',
  },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
  {
    key: 'Permissions-Policy',
    value: 'microphone=(), geolocation=(), fullscreen=(), camera=()',
  },
  {
    key: 'Cross-Origin-Opener-Policy',
    value: 'same-origin-allow-popups', // https://docs.base.org/identity/smart-wallet/guides/tips/popup-tips#cross-origin-opener-policy  (dependency of REOWN)
  },
  {
    key: 'Cross-Origin-Embedder-Policy',
    value: 'credentialless',
  },
  {
    key: 'Cache-Control',
    value: 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
  },
  {
    key: 'Pragma',
    value: 'no-cache',
  },
  {
    key: 'Expires',
    value: '0',
  },
];
