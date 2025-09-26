import { StorageHubClient } from '@storagehub-sdk/core';
import type { Address, WalletClient } from 'viem';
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

async function createBucket(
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

interface IssueStorageRequestParams {
  client: StorageHubClientType;
  mspId: Address;
  bucketId: Address;
  fileLocation: string;
  fingerprint: Address;
  fileSize: bigint;
  peerIds: Address[];
  replicationLevel: number;
  replicas: number;
}

async function issueStorageRequest({
  client,
  bucketId,
  fileLocation,
  fingerprint,
  fileSize,
  mspId,
  peerIds,
  replicationLevel,
  replicas,
}: IssueStorageRequestParams): Promise<Address> {
  return await client.issueStorageRequest(
    bucketId,
    fileLocation,
    fingerprint,
    fileSize,
    mspId,
    peerIds,
    replicationLevel,
    replicas,
  );
}

export const storageHubService = {
  createClient,
  createBucket,
  issueStorageRequest,
} as const;
