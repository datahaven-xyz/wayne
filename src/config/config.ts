import type { AppKitNetwork } from '@reown/appkit/networks';
import { phaveAssetAmount, phaveChainAsset } from '@/config/assets';
import { ChainKey } from '@/config/config.constants';
import type { ChainConfig, Explorer } from '@/config/config.interfaces';
import { createReownChain } from '@/utils/createChain';

const polkadotJsExplorer = (ws: string): Explorer => ({
  name: 'Polkadot JS Apps',
  description: 'Explorer & UI',
  url: `https://polkadot.js.org/apps?rpc=${encodeURIComponent(ws)}`,
  logo: '/images/logo_polkadot.svg',
});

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
  ws: 'wss://dh-validator-0.datahaven-kt.xyz',
  http: 'https://dh-validator-0.datahaven-kt.xyz',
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
  [ChainKey.TESTNET, stagenet],
  [ChainKey.MAINNET, stagenet],
]);

export const CHAIN_LIST = Array.from(CHAIN_CONFIGS.values());

// TODO: add configs for mainnet and testnet
export const reownChains = new Map<ChainKey, AppKitNetwork>([
  [ChainKey.TESTNET, createReownChain(stagenet)],
  [ChainKey.MAINNET, createReownChain(stagenet)],
]);

export const DEFAULT_CHAIN_KEY = ChainKey.TESTNET;
