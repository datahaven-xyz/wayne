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

const have = new Asset({
  key: 'have',
  originSymbol: 'HAVE',
});
export const haveChainAsset = ChainAsset.fromAsset(have, {
  decimals: 18,
});
export const haveAssetAmount = AssetAmount.fromChainAsset(haveChainAsset, {
  amount: 0n,
});
