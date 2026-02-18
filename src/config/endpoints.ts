import { datahavenTestnet as datahavenTestnetViem } from 'viem/chains';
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
    ws: datahavenTestnetViem.rpcUrls.default.webSocket[0],
    http: datahavenTestnetViem.rpcUrls.default.http[0],
    mspUrl: 'https://deo-dh-backend.testnet.datahaven-infra.network',
    explorer: datahavenTestnetViem.blockExplorers?.default?.url,
  },
  [ChainKey.MAINNET]: {
    ws: '',
    http: '',
    mspUrl: '',
  },
};

const isRemoteUrl = (url: string) =>
  !url.includes('127.0.0.1') && !url.includes('localhost');

// Filter out localhost endpoints for CSP compliance (they use HTTP)
export const allDatahavenEndpoints = Object.values(ENDPOINTS)
  .flatMap((e) => [e.http, e.ws, e.mspUrl])
  .filter(Boolean)
  .filter(isRemoteUrl);

export const allMspEndpoints = Object.values(ENDPOINTS)
  .map((e) => e.mspUrl)
  .filter(Boolean)
  .filter(isRemoteUrl);
