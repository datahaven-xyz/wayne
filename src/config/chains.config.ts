import { phaveAssetAmount, phaveChainAsset } from './assets';
import { ChainKey } from './config.constants';
import type { ChainConfig, Explorer } from './config.interfaces';

const polkadotJsExplorer = (ws: string): Explorer => ({
  name: 'Polkadot JS Apps',
  description: 'Explorer & UI',
  url: `https://polkadot.js.org/apps?rpc=${encodeURIComponent(ws)}`,
  logo: '/images/logo_polkadot.svg',
});

import { ENDPOINTS } from './endpoints';

const local: ChainConfig = {
  id: 1283,
  asset: phaveChainAsset,
  mspId: '0x0000000000000000000000000000000000000000000000000000000000000000', // FIXME: add mspId
  blockTime: 6,
  genesisHash:
    '0x7341f1d1c17e7bda78c0a29069335a244f3585ab3090a99f22337fdbdfd55921',
  key: ChainKey.LOCAL,
  name: 'DataHaven Stagenet',
  //   parachainId: 3000,
  ss58Format: 1283,
  //   relay: some relay,
  //   subscanApiUrl: 'https://SOMEHITNG.api.subscan.io',
  ws: ENDPOINTS[ChainKey.STAGENET].ws,
  http: ENDPOINTS[ChainKey.STAGENET].http,
  getAssetAmount: (amount: bigint | number = 0n) =>
    phaveAssetAmount.copyWith({ amount }),
  getTransactionUrl: (blockHash: string) =>
    `https://polkadot.js.org/apps?rpc=${stagenet.ws}#/explorer/query/${blockHash}`,
  mspUrl: 'http://127.0.0.1:8080',
  explorers: [
    polkadotJsExplorer('wss://services.example-testnet.network/testnet'),
  ],
};

const stagenet: ChainConfig = {
  id: 1283,
  asset: phaveChainAsset,
  mspId: '0x0000000000000000000000000000000000000000000000000000000000000000', // FIXME: add mspId
  blockTime: 6,
  genesisHash:
    '0x7341f1d1c17e7bda78c0a29069335a244f3585ab3090a99f22337fdbdfd55921',
  key: ChainKey.STAGENET,
  name: 'DataHaven Stagenet',
  //   parachainId: 3000,
  ss58Format: 1283,
  //   relay: some relay,
  //   subscanApiUrl: 'https://SOMEHITNG.api.subscan.io',
  ws: ENDPOINTS[ChainKey.STAGENET].ws,
  http: ENDPOINTS[ChainKey.STAGENET].http,
  getAssetAmount: (amount: bigint | number = 0n) =>
    phaveAssetAmount.copyWith({ amount }),
  getTransactionUrl: (blockHash: string) =>
    `https://polkadot.js.org/apps?rpc=${stagenet.ws}#/explorer/query/${blockHash}`,
  mspUrl: 'http://127.0.0.1:8080',
  explorers: [
    polkadotJsExplorer('wss://services.example-testnet.network/testnet'),
  ],
};

// TODO: add configs for mainnet and testnet
export const CHAIN_CONFIGS = new Map<ChainKey, ChainConfig>([
  [ChainKey.LOCAL, local],
  [ChainKey.TESTNET, stagenet],
  [ChainKey.MAINNET, stagenet],
]);

export const CHAIN_LIST = Array.from(CHAIN_CONFIGS.values());

export const DEFAULT_CHAIN_KEY = ChainKey.TESTNET;
