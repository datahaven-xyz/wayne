import { Asset, AssetAmount, ChainAsset } from '@moonbeam-network/xcm-types';

const pshub = new Asset({
  key: 'psHUB',
  originSymbol: 'PSHUB',
});
export const psHubChainAsset = ChainAsset.fromAsset(pshub, {
  decimals: 18,
});
export const psHubAssetAmount = AssetAmount.fromChainAsset(psHubChainAsset, {
  amount: 0n,
});

const mockHave = new Asset({
  key: 'mock-have',
  originSymbol: 'MOCK',
});
export const mockHaveChainAsset = ChainAsset.fromAsset(mockHave, {
  decimals: 18,
});
export const mockHaveAssetAmount = AssetAmount.fromChainAsset(
  mockHaveChainAsset,
  {
    amount: 0n,
  },
);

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
