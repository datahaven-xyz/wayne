import { Asset, AssetAmount, ChainAsset } from '@moonbeam-network/xcm-types';

export const phave = new Asset({
  key: 'phave',
  originSymbol: 'PHAVE',
});
export const phaveChainAsset = ChainAsset.fromAsset(phave, {
  decimals: 18,
});
export const phaveAssetAmount = AssetAmount.fromChainAsset(phaveChainAsset, {
  amount: 0n,
});
