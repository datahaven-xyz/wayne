import { phaveAssetAmount, phaveChainAsset } from '@/config/assets';
import { ChainKey } from '@/config/config.constants';
import type { ChainConfig } from '@/config/config.interfaces';

export const stagenet: ChainConfig = {
  asset: phaveChainAsset,
  blockTime: 6,
  genesisHash:
    '0x7341f1d1c17e7bda78c0a29069335a244f3585ab3090a99f22337fdbdfd55921',
  key: ChainKey.STAGENET,
  name: 'DataHaven Stagenet',
  //   parachainId: 3000,
  ss58Format: 1283,
  //   relay: moonbaseRelay,
  //   subscanApiUrl: 'https://SOMEHITNG.api.subscan.io',
  ws: 'wss://dh-validator-0.datahaven-kt.xyz',
  http: '',
  getAssetAmount: (amount: bigint | number = 0n) =>
    phaveAssetAmount.copyWith({ amount }),
  getTransactionUrl: (blockHash: string) =>
    // `${EXPLORERS.subscanDancebox.url}/extrinsic/${txHash}`,
    `https://polkadot.js.org/apps?rpc=${stagenet.ws}#/explorer/query/${blockHash}`,
  mspUrl: 'http://127.0.0.1:8080',
};

// TODO: add configs for mainnet and testnet
export const chains = new Map<ChainKey, ChainConfig>([
  [ChainKey.TESTNET, stagenet],
  [ChainKey.MAINNET, stagenet],
]);

export const DEFAULT_CHAIN_KEY = ChainKey.TESTNET;
