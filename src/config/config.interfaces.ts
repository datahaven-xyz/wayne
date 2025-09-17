import type { AssetAmount, ChainAsset } from '@moonbeam-network/xcm-types';
import type { ChainKey } from '@/config/config.constants';

export interface ChainConfig {
  key: ChainKey;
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
  getTransactionUrl: (blockHash: string, txHash: string) => string;
  getAssetAmount: (amount?: bigint | number) => AssetAmount;
}
