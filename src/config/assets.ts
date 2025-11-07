import { Asset, AssetAmount, ChainAsset } from '@moonbeam-network/xcm-types';

const stage = new Asset({
  key: 'stage-have',
  originSymbol: 'STAGE',
});
export const stageChainAsset = ChainAsset.fromAsset(stage, {
  decimals: 18,
});
export const stageAssetAmount = AssetAmount.fromChainAsset(stageChainAsset, {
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
