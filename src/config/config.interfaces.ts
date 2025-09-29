import type { AssetAmount, ChainAsset } from '@moonbeam-network/xcm-types';
import type { ChainKey } from './config.constants';

export type Explorer = {
  name: string;
  url: string;
  description?: string;
  logo?: string;
};
export interface ChainConfig {
  id: number;
  key: ChainKey;
  mspId: `0x${string}`;
  // relay: Parachain;
  blockTime: number;
  asset: ChainAsset;
  genesisHash: string;
  name: string;
  // subscanApiUrl?: string;
  // parachainId: number;
  ss58Format: number;
  ws: string;
  http: string;
  mspUrl: string;
  peerIds: string[];
  getTransactionUrl: (blockHash: string, txHash: string) => string;
  getAssetAmount: (amount?: bigint | number) => AssetAmount;
  explorers: Explorer[];
}
