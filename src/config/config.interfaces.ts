import type { AssetAmount, ChainAsset } from '@moonbeam-network/xcm-types';
import type { Address } from 'viem';
import type { ChainKey } from './config.constants';

interface BlockExplorer {
  name: string;
  url: string;
}

export interface ChainConfig {
  id: number;
  key: ChainKey;
  testnet: boolean;
  mspId: `0x${string}`;
  mspName: string;
  blockTime: number;
  asset: ChainAsset;
  genesisHash: string;
  name: string;
  ss58Format: number;
  filesystemContractAddress: Address;
  ws: string;
  http: string;
  mspUrl: string;
  getTransactionUrl: ({
    blockHash,
    txHash,
  }: {
    blockHash?: string | Address;
    txHash?: string | Address;
  }) => string;
  getAssetAmount: (amount?: bigint | number) => AssetAmount;
  explorer?: BlockExplorer;
}
