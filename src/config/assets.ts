import { Asset, AssetAmount, ChainAsset } from '@moonbeam-network/xcm-types';

const shub = new Asset({
  key: 'shub',
  originSymbol: 'SHUB',
});
export const shubChainAsset = ChainAsset.fromAsset(shub, {
  decimals: 18,
});
export const shubAssetAmount = AssetAmount.fromChainAsset(shubChainAsset, {
  amount: 0n,
});

const phave = new Asset({
  key: 'phave',
  originSymbol: 'PHAVE',
});
export const phaveChainAsset = ChainAsset.fromAsset(phave, {
  decimals: 18,
});
export const phaveAssetAmount = AssetAmount.fromChainAsset(phaveChainAsset, {
  amount: 0n,
});
