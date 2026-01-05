'use client';

import { ReplicationLevel, StorageHubClient } from '@storagehub-sdk/core';
import type { Address, Chain, WalletClient } from 'viem';
import type { ChainConfig } from '@/config/config.interfaces';
import type { DappFileInfo } from '@/services/mspService/types';
import { format0xPrefixId } from '@/utils/bucketId';
import { createViemChain } from '@/utils/createChain';

export type StorageHubClientType = StorageHubClient;

function createClient(
  chain: ChainConfig,
  walletClient: WalletClient,
): StorageHubClientType {
  const viemChain = createViemChain(chain);

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ storageHubService.ts:18 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* viemChain = ');
  console.log(viemChain);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  return new StorageHubClient({
    rpcUrl: chain.http,
    chain: viemChain as Chain,
    walletClient: walletClient,
    filesystemContractAddress: chain.filesystemContractAddress,
  });
}

async function createBucket(
  client: StorageHubClientType,
  bucketName: string,
  mspId: Address,
  isPrivate: boolean,
  valuePropId: string,
): Promise<Address | undefined> {
  if (!client) throw new Error('Storage Hub client not ready');
  if (!mspId) throw new Error('MSP ID not found');
  if (!bucketName) throw new Error('Bucket name not found');
  if (!valuePropId) throw new Error('Value prop ID not found');

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ storageHubService.ts:38 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* client = ');
  console.log(client);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  try {
    const hash = await client.createBucket(
      mspId,
      bucketName,
      isPrivate,
      valuePropId as Address,
    );

    console.log('✅ createBucket hash = ', hash);

    return hash;
  } catch (error) {
    console.error('❌ Create bucket failed', error);
    throw error;
  }
}

interface IssueStorageRequestParams {
  client: StorageHubClientType;
  mspId: Address;
  bucketId: string;
  fileLocation: string;
  fingerprint: Address;
  fileSize: bigint;
  peerIds: string[];
  replicationLevel?: ReplicationLevel;
  replicas?: number;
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
    replicationLevel = ReplicationLevel.Custom,
    replicas = 1,
  } = params;

  if (!client) throw new Error('MSP client not ready');
  if (!fingerprint) throw new Error('Fingerprint not found');
  if (!fileLocation) throw new Error('Path to upload not found');
  if (!peerIds) throw new Error('Peer IDs not found');

  const fixedBucketId = format0xPrefixId(bucketId);

  try {
    const hash = await client.issueStorageRequest(
      fixedBucketId,
      fileLocation,
      fingerprint,
      fileSize,
      mspId,
      peerIds,
      replicationLevel,
      replicas,
    );
    console.log('✅ issueStorageRequest hash = ', hash);

    return hash;
  } catch (error) {
    console.error('❌ Storage request failed', error);
    throw error;
  }
}

async function deleteBucket(
  client: StorageHubClientType,
  bucketId: Address | string,
): Promise<Address | undefined> {
  if (!client) throw new Error('Storage Hub client not ready');
  if (!bucketId) throw new Error('Bucket ID not found');

  const fixedId = format0xPrefixId(bucketId);

  try {
    const hash = await client.deleteBucket(fixedId);
    console.log('✅ deleteBucket hash = ', hash);

    return hash;
  } catch (error) {
    console.error('❌ Storage request failed', error);
    throw error;
  }
}

async function deleteFile(
  client: StorageHubClientType,
  fileInfo: DappFileInfo,
): Promise<Address | undefined> {
  if (!client) throw new Error('deleteFile: Storage Hub client not ready');
  if (!fileInfo) throw new Error('deleteFile: FileInfo info not found');

  const param = {
    fileKey: format0xPrefixId(fileInfo.fileKey),
    fingerprint: format0xPrefixId(fileInfo.fingerprint),
    bucketId: format0xPrefixId(fileInfo.bucketId),
    location: fileInfo.location,
    size: BigInt(fileInfo.size),
    blockHash: format0xPrefixId(fileInfo.blockHash),
    ...(fileInfo.txHash ? { txHash: format0xPrefixId(fileInfo.txHash) } : {}),
  };

  try {
    const hash = await client.requestDeleteFile(param);
    console.log('✅ deleteFile hash = ', hash);

    return hash;
  } catch (error) {
    console.error('❌ Storage request failed', error);
    throw error;
  }
}

export const storageHubService = {
  createClient,
  createBucket,
  issueStorageRequest,
  deleteBucket,
  deleteFile,
} as const;
