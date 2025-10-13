'use client';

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
  mspId: Address,
  isPrivate: boolean,
  valuePropId: string,
): Promise<Address | undefined> {
  try {
    const hash = await client.createBucket(
      mspId,
      bucketName,
      isPrivate,
      valuePropId as Address,
    );
    return hash;
  } catch (error) {
    console.error('Create bucket failed', error);
    throw error;
  }
}

interface IssueStorageRequestParams {
  client: StorageHubClientType;
  mspId: Address;
  bucketId: Address;
  fileLocation: string;
  fingerprint: Address;
  fileSize: bigint;
  peerIds: string[];
  replicationLevel: number;
  replicas: number;
}

async function issueStorageRequest(
  params: IssueStorageRequestParams,
): Promise<Address | undefined> {
  const {
    client,
    bucketId,
    fileLocation,
    fingerprint,
    fileSize,
    mspId,
    peerIds,
    replicationLevel,
    replicas,
  } = params;

  console.log('* bucketId = ');
  console.log(bucketId);
  console.log('* fileLocation = ');
  console.log(fileLocation);
  console.log('* fingerprint = ');
  console.log(fingerprint);
  console.log('* fileSize = ');
  console.log(fileSize);
  console.log('* mspId = ');
  console.log(mspId);
  console.log('* peerIds = ');
  console.log(peerIds);
  console.log('* replicationLevel = ');
  console.log(replicationLevel);
  console.log('* replicas = ');
  console.log(replicas);

  try {
    const hash = await client.issueStorageRequest(
      bucketId,
      fileLocation,
      fingerprint,
      fileSize,
      mspId,
      peerIds,
      replicationLevel,
      replicas,
    );
    return hash;
  } catch (error) {
    console.error('Storage request failed', error);
    throw error;
  }
}

export const storageHubService = {
  createClient,
  createBucket,
  issueStorageRequest,
} as const;
