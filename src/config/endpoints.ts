import { ChainKey } from './config.constants';

export interface ChainEndpoints {
  ws: string;
  http: string;
}

export const ENDPOINTS: Record<ChainKey, ChainEndpoints> = {
  [ChainKey.STAGENET]: {
    ws: 'wss://dh-validator-0.datahaven-kt.xyz',
    http: 'https://dh-validator-0.datahaven-kt.xyz',
  },
  [ChainKey.TESTNET]: {
    ws: 'wss://dh-validator-0.datahaven-kt.xyz',
    http: 'https://dh-validator-0.datahaven-kt.xyz',
  },
  [ChainKey.MAINNET]: {
    ws: 'wss://dh-validator-0.datahaven-kt.xyz',
    http: 'https://dh-validator-0.datahaven-kt.xyz',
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
