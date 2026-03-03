export const DAPP_NAME = 'DataHaven App';

export const ChainKey = {
  LOCAL: 'local',
  STAGENET: 'stagenet',
  TESTNET: 'testnet',
  MAINNET: 'mainnet',
} as const;

export type ChainKey = (typeof ChainKey)[keyof typeof ChainKey];

export const DisplayFallback = {
  NotAvailable: 'N/A',
  Dash: '-',
  Unknown: 'Unknown',
} as const;

export type DisplayFallback =
  (typeof DisplayFallback)[keyof typeof DisplayFallback];
