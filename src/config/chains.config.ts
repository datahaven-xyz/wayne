import { env } from '@/env.mjs';
import { getDefaultChainKey } from '@/utils/chainKey';
import {
  haveAssetAmount,
  haveChainAsset,
  mockHaveAssetAmount,
  mockHaveChainAsset,
  stageAssetAmount,
  stageChainAsset,
} from './assets';
import { ChainKey } from './config.constants';
import type { ChainConfig, Explorer } from './config.interfaces';
import { ENDPOINTS } from './endpoints';

const polkadotJsExplorer = (ws: string): Explorer => ({
  name: 'Polkadot JS Apps',
  description: 'Explorer & UI',
  url: `https://polkadot.js.org/apps?rpc=${encodeURIComponent(ws)}`,
  logo: '/images/logo_polkadot.svg',
});

const local: ChainConfig = {
  id: 181222,
  asset: stageChainAsset,
  testnet: true,
  mspId: '0x0000000000000000000000000000000000000000000000000000000000000300',
  mspName: 'Local MSP',
  blockTime: 6,
  genesisHash:
    '0x343438f3340e2240a4f8a52b50c189dd961332fbc377d94baac8fc9c6f95b4a0',
  key: ChainKey.LOCAL,
  name: 'Storage Hub Solochain EVM Dev',
  ss58Format: 42,
  filesystemContractAddress: '0x0000000000000000000000000000000000000064',
  ws: ENDPOINTS[ChainKey.LOCAL].ws,
  http: ENDPOINTS[ChainKey.LOCAL].http,
  mspUrl: ENDPOINTS[ChainKey.LOCAL].mspUrl,
  explorers: [polkadotJsExplorer(ENDPOINTS[ChainKey.LOCAL].ws)],
  getAssetAmount: (amount: bigint | number = 0n) =>
    stageAssetAmount.copyWith({ amount }),
  getTransactionUrl: (blockHash: string) =>
    `https://polkadot.js.org/apps?rpc=${local.ws}#/explorer/query/${blockHash}`,
};

const stagenet: ChainConfig = {
  id: 55932,
  asset: haveChainAsset,
  testnet: true,
  mspId: '0x0000000000000000000000000000000000000000000000000000000000000001',
  mspName: 'DataHaven Fn. Stagenet MSP',
  blockTime: 6,
  genesisHash:
    '0x72d0856fd339e09cb21df7bac8ac3120bd871e327ec0e1658395df68acef9bee',
  key: ChainKey.STAGENET,
  name: 'DataHaven Stagenet',
  ss58Format: 55932,
  filesystemContractAddress: '0x0000000000000000000000000000000000000404',
  ws: ENDPOINTS[ChainKey.STAGENET].ws,
  http: ENDPOINTS[ChainKey.STAGENET].http,
  mspUrl: ENDPOINTS[ChainKey.STAGENET].mspUrl,
  getAssetAmount: (amount: bigint | number = 0n) =>
    haveAssetAmount.copyWith({ amount }),
  getTransactionUrl: (blockHash: string) =>
    `https://polkadot.js.org/apps?rpc=${stagenet.ws}#/explorer/query/${blockHash}`,
  explorers: [polkadotJsExplorer(ENDPOINTS[ChainKey.STAGENET].ws)],
};

const testnet: ChainConfig = {
  id: 55931,
  asset: mockHaveChainAsset,
  testnet: true,
  mspId: '0x0000000000000000000000000000000000000000000000000000000000000001',
  mspName: 'DataHaven Fn. Testnet MSP',
  blockTime: 6,
  genesisHash:
    '0xdbf403d348916fb0694485bc7f9c0d8c53fdf86664ebac019af209c090c3df99',
  key: ChainKey.TESTNET,
  name: 'DataHaven Testnet',
  ss58Format: 55931,
  filesystemContractAddress: '0x0000000000000000000000000000000000000404',
  ws: ENDPOINTS[ChainKey.TESTNET].ws,
  http: ENDPOINTS[ChainKey.TESTNET].http,
  mspUrl: ENDPOINTS[ChainKey.TESTNET].mspUrl,
  getAssetAmount: (amount: bigint | number = 0n) =>
    mockHaveAssetAmount.copyWith({ amount }),
  getTransactionUrl: (blockHash: string) =>
    `https://polkadot.js.org/apps?rpc=${stagenet.ws}#/explorer/query/${blockHash}`,
  explorers: [polkadotJsExplorer(ENDPOINTS[ChainKey.TESTNET].ws)],
};

// ! This config is main. the chains added to it will be allowed in the whole dapp
const CHAIN_CONFIGS = new Map<ChainKey, ChainConfig>([
  [ChainKey.TESTNET, testnet],
]);

if (env.NEXT_PUBLIC_LOCAL_CHAIN_ENABLED) {
  CHAIN_CONFIGS.set(ChainKey.LOCAL, local);
}
if (env.NEXT_PUBLIC_STAGENET_CHAIN_ENABLED) {
  CHAIN_CONFIGS.set(ChainKey.STAGENET, stagenet);
}

export const CHAIN_LIST = Array.from(CHAIN_CONFIGS.values());
export const CHAIN_KEYS = CHAIN_LIST.map((chain) => chain.key);

export const DEFAULT_CHAIN_KEY = getDefaultChainKey(CHAIN_CONFIGS);

export function getChainConfig(key: ChainKey): ChainConfig {
  const cfg = CHAIN_CONFIGS.get(key);

  if (!cfg) {
    throw new Error(`Chain config for ${String(key)} not found`);
  }

  return cfg;
}

export function getConfigById(id: number): ChainConfig {
  const config = CHAIN_LIST.find((cfg) => cfg.id === id);

  if (!config) {
    throw new Error(`Chain config for id ${id} not found`);
  }

  return config;
}
