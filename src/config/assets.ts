import { Asset, AssetAmount, ChainAsset } from '@moonbeam-network/xcm-types';

const pshub = new Asset({
  key: 'pshub',
  originSymbol: 'PSHUB',
});
export const pshubChainAsset = ChainAsset.fromAsset(pshub, {
  decimals: 18,
});
export const pshubAssetAmount = AssetAmount.fromChainAsset(pshubChainAsset, {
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
