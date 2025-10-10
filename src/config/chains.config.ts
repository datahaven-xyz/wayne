import {
  phaveAssetAmount,
  phaveChainAsset,
  pshubAssetAmount,
  pshubChainAsset,
} from './assets';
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
  id: 181222,
  asset: pshubChainAsset,
  mspId: '0x0000000000000000000000000000000000000000000000000000000000000300',
  blockTime: 6,
  genesisHash:
    '0x343438f3340e2240a4f8a52b50c189dd961332fbc377d94baac8fc9c6f95b4a0',
  key: ChainKey.LOCAL,
  name: 'Storage Hub Solochain EVM Dev',
  ss58Format: 42,
  ws: ENDPOINTS[ChainKey.LOCAL].ws,
  http: ENDPOINTS[ChainKey.LOCAL].http,
  mspUrl: ENDPOINTS[ChainKey.LOCAL].mspUrl,
  peerIds: ['12D3KooWMvbhtYjbhgjoDzbnf71SFznJAKBBkSGYEUtnpES1y9tM'],
  explorers: [polkadotJsExplorer(ENDPOINTS[ChainKey.LOCAL].ws)],
  getAssetAmount: (amount: bigint | number = 0n) =>
    pshubAssetAmount.copyWith({ amount }),
  getTransactionUrl: (blockHash: string) =>
    `https://polkadot.js.org/apps?rpc=${local.ws}#/explorer/query/${blockHash}`,
};

const stagenet: ChainConfig = {
  id: 1284,
  asset: phaveChainAsset,
  mspId: '0x0000000000000000000000000000000000000000000000000000000000000000', // FIXME: add mspId
  blockTime: 6,
  genesisHash:
    '0x7341f1d1c17e7bda78c0a29069335a244f3585ab3090a99f22337fdbdfd55921',
  key: ChainKey.STAGENET,
  name: 'DataHaven Stagenet',
  ss58Format: 1283,
  ws: ENDPOINTS[ChainKey.STAGENET].ws,
  http: ENDPOINTS[ChainKey.STAGENET].http,
  mspUrl: 'http://127.0.0.1:8080',
  peerIds: [], // FIXME: add peerIds
  getAssetAmount: (amount: bigint | number = 0n) =>
    phaveAssetAmount.copyWith({ amount }),
  getTransactionUrl: (blockHash: string) =>
    `https://polkadot.js.org/apps?rpc=${stagenet.ws}#/explorer/query/${blockHash}`,
  explorers: [
    polkadotJsExplorer('wss://services.example-testnet.network/testnet'),
  ],
};

// ! This config is main. the chains added to it will be allowed in the whole dapp
export const CHAIN_CONFIGS = new Map<ChainKey, ChainConfig>([
  [ChainKey.LOCAL, local],
  // [ChainKey.STAGENET, stagenet],
  // [ChainKey.TESTNET, stagenet],
  // [ChainKey.MAINNET, stagenet],
]);

export const CHAIN_LIST = Array.from(CHAIN_CONFIGS.values());
export const CHAIN_KEYS = CHAIN_LIST.map((chain) => chain.key);

export const DEFAULT_CHAIN_KEY = CHAIN_LIST[CHAIN_LIST.length - 1].key;
