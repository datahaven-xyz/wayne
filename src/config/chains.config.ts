import { env } from '@/env.mjs';

console.log(
  '\x1b[34m████████████████████▓▓▒▒░ chains.config.ts:2 ░▒▒▓▓████████████████████\x1b[0m',
);
console.log('* env = ');
console.log(env);
console.log(
  '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
);

import {
  haveAssetAmount,
  haveChainAsset,
  shubAssetAmount,
  shubChainAsset,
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
  asset: shubChainAsset,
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
  peerIds: [
    '12D3KooWMvbhtYjbhgjoDzbnf71SFznJAKBBkSGYEUtnpES1y9tM',
    '12D3KooWSUvz8QM5X4tfAaSLErAZjR2puojo16pULBHyqTMGKtNV',
  ],
  explorers: [polkadotJsExplorer(ENDPOINTS[ChainKey.LOCAL].ws)],
  getAssetAmount: (amount: bigint | number = 0n) =>
    shubAssetAmount.copyWith({ amount }),
  getTransactionUrl: (blockHash: string) =>
    `https://polkadot.js.org/apps?rpc=${local.ws}#/explorer/query/${blockHash}`,
};

const stagenet: ChainConfig = {
  id: 1283,
  asset: haveChainAsset,
  mspId: '0x0000000000000000000000000000000000000000000000000000000000000001',
  blockTime: 6,
  genesisHash:
    '0x72d0856fd339e09cb21df7bac8ac3120bd871e327ec0e1658395df68acef9bee',
  key: ChainKey.STAGENET,
  name: 'DataHaven Stagenet',
  ss58Format: 1283,
  ws: ENDPOINTS[ChainKey.STAGENET].ws,
  http: ENDPOINTS[ChainKey.STAGENET].http,
  mspUrl: ENDPOINTS[ChainKey.STAGENET].mspUrl,
  peerIds: [
    '12D3KooWDadxFa4wF9ZYMasq8fA8Nw1568fqJsUVMwtgwRX5UqDP',
    '12D3KooWMjBeF4rW1m8dct47kzrufJphtbnc8mkSerHBYUXvsdLj',
    '12D3KooWE3Qp5QCJszGWCPEtzXXobGdZoRLb1iPzkfZyPne3FJNt',
  ],
  getAssetAmount: (amount: bigint | number = 0n) =>
    haveAssetAmount.copyWith({ amount }),
  getTransactionUrl: (blockHash: string) =>
    `https://polkadot.js.org/apps?rpc=${stagenet.ws}#/explorer/query/${blockHash}`,
  explorers: [polkadotJsExplorer(ENDPOINTS[ChainKey.STAGENET].ws)],
};

// ! This config is main. the chains added to it will be allowed in the whole dapp
export const CHAIN_CONFIGS = new Map<ChainKey, ChainConfig>([
  // [ChainKey.LOCAL, local],
  [ChainKey.STAGENET, stagenet],
  // [ChainKey.TESTNET, stagenet],
  // [ChainKey.MAINNET, stagenet],
]);

if (env.NEXT_PUBLIC_LOCAL_CHAIN_ENABLED) {
  CHAIN_CONFIGS.set(ChainKey.LOCAL, local);
}

export const CHAIN_LIST = Array.from(CHAIN_CONFIGS.values());
export const CHAIN_KEYS = CHAIN_LIST.map((chain) => chain.key);

export const DEFAULT_CHAIN_KEY = CHAIN_LIST[CHAIN_LIST.length - 1].key;
