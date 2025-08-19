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
  'https://cca-lite.coinbase.com/metrics',
  'https://cca-lite.coinbase.com/amp',
];

const connectSrcUrls = [
  'wss://*.moonbeam.network',
  'wss://*.moondev.network',
  'wss://*.ol-infra.network',
  'https://www.google.com/recaptcha/',
  'https://cca-lite.coinbase.com/amp',
  ...walletConnectReown,
];

const frameAncestorsUrls = [
  'https://verify.walletconnect.org',
  'https://verify.walletconnect.com',
];

const frameSrcUrls = [
  ...walletConnectReown,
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
