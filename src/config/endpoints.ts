import { ChainKey } from './config.constants';

interface ChainEndpoints {
  ws: string;
  http: string;
  mspUrl: string;
}

export const ENDPOINTS: Record<ChainKey, ChainEndpoints> = {
  [ChainKey.LOCAL]: {
    ws: 'ws://127.0.0.1:9888',
    http: 'http://127.0.0.1:9888',
    mspUrl: 'http://127.0.0.1:8080',
  },
  [ChainKey.STAGENET]: {
    ws: 'wss://dh-validator-0.datahaven-kt.xyz',
    http: 'https://dh-validator-0.datahaven-kt.xyz',
    mspUrl: '',
  },
  [ChainKey.TESTNET]: {
    ws: '',
    http: '',
    mspUrl: '',
  },
  [ChainKey.MAINNET]: {
    ws: '',
    http: '',
    mspUrl: '',
  },
};

export function getAllHttpEndpoints(): string[] {
  return Object.values(ENDPOINTS)
    .map((e) => e.http)
    .filter(Boolean);
}

export function getAllWsEndpoints(): string[] {
  return Object.values(ENDPOINTS)
    .map((e) => e.ws)
    .filter(Boolean);
}
