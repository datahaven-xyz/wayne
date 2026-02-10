import { ChainKey } from './config.constants';

interface ChainEndpoints {
  ws: string;
  http: string;
  mspUrl: string;
  explorer?: string;
}

/**
 * Public network endpoints for each supported chain.
 *
 * These URLs point to publicly accessible RPC nodes, MSP backends, and block
 * explorers operated by the DataHaven project. They are intentionally
 * hardcoded so the dapp works out of the box without extra configuration.
 */
export const ENDPOINTS: Record<ChainKey, ChainEndpoints> = {
  [ChainKey.LOCAL]: {
    ws: 'ws://127.0.0.1:9888',
    http: 'http://127.0.0.1:9888',
    mspUrl: 'http://127.0.0.1:8080',
  },
  [ChainKey.STAGENET]: {
    ws: 'wss://services.datahaven-dev.network/stagenet',
    http: 'https://services.datahaven-dev.network/stagenet',
    mspUrl: 'https://deo-dh-backend.stagenet.datahaven-infra.network',
  },
  [ChainKey.TESTNET]: {
    ws: 'wss://services.datahaven-testnet.network/testnet',
    http: 'https://services.datahaven-testnet.network/testnet',
    mspUrl: 'https://deo-dh-backend.testnet.datahaven-infra.network',
    explorer: 'https://testnet.dhscan.io',
  },
  [ChainKey.MAINNET]: {
    ws: '',
    http: '',
    mspUrl: '',
  },
};

// Filter out localhost endpoints for CSP compliance (they use HTTP)
export const allDatahavenEndpoints = Object.values(ENDPOINTS)
  .flatMap((e) => [e.http, e.ws, e.mspUrl])
  .filter(Boolean)
  .filter((url) => !url.includes('127.0.0.1') && !url.includes('localhost'));
