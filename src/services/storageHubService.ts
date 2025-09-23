import { StorageHubClient } from '@storagehub-sdk/core';
import type { WalletClient } from 'viem';
import type { ChainConfig } from '@/config/config.interfaces';
import { createViemChain } from '@/utils/createChain';

export type StorageHubClientType = StorageHubClient;

function createClient(
  chain: ChainConfig,
  walletClient: WalletClient,
): StorageHubClientType {
  const viemChain = createViemChain(chain);

  return new StorageHubClient({
    rpcUrl: chain.http,
    chain: viemChain,
    walletClient: walletClient,
  });
}

export async function createBucket(
  client: StorageHubClientType,
  bucketName: string,
  mspId: `0x${string}`,
  isPrivate: boolean,
  valuePropId: string,
): Promise<`0x${string}`> {
  return await client.createBucket(
    mspId,
    bucketName,
    isPrivate,
    valuePropId as `0x${string}`,
  );
}

export const storageHubService = {
  createClient,
  createBucket,
} as const;
