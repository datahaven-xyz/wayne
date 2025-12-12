'use client';

import { ReplicationLevel, StorageHubClient } from '@storagehub-sdk/core';
import type { Address, Chain, Transport, WalletClient } from 'viem';
import { createWalletClient, toHex } from 'viem';
import type { ChainConfig } from '@/config/config.interfaces';
import type { DappFileInfo } from '@/services/mspService/types';
import { format0xPrefixId } from '@/utils/bucketId';
import { createViemChain } from '@/utils/createChain';

export type StorageHubClientType = StorageHubClient;

type Eip1193RequestArgs = { method: string; params?: unknown[] | object };

function createSdkWalletClient(params: {
  wagmiWalletClient: WalletClient;
  chainId: number;
  chain: Chain;
}): WalletClient {
  const { wagmiWalletClient, chainId, chain } = params;
  const expectedChainIdHex = toHex(chainId);
  const isDebug =
    typeof process !== 'undefined' &&
    process.env.NEXT_PUBLIC_STORAGEHUB_DEBUG === '1';

  /**
   * Reown/AppKit can return CAIP-formatted chainIds (e.g. "eip155:55931") from
   * the underlying provider for `eth_chainId`, which viem cannot parse.
   *
   * Here we wrap the existing viem Transport (which wagmi uses under the hood)
   * and normalize ONLY `eth_chainId` to a hex string.
   */
  const baseTransport = wagmiWalletClient.transport as unknown;

  type TransportInstance = {
    request: (args: Eip1193RequestArgs) => Promise<unknown>;
  } & Record<string, unknown>;

  type TransportFactory = (opts: Parameters<Transport>[0]) => TransportInstance;

  const wrappedTransport = ((
    opts: Parameters<Transport>[0],
  ): TransportInstance => {
    const instance =
      typeof baseTransport === 'function'
        ? (baseTransport as unknown as TransportFactory)(opts)
        : (baseTransport as TransportInstance);

    if (!instance || typeof instance.request !== 'function') {
      throw new Error(
        'StorageHub SDK: wallet transport has no request() (cannot normalize eth_chainId)',
      );
    }
    return {
      ...instance,
      request: async (args: Eip1193RequestArgs): Promise<unknown> => {
        if (args.method === 'eth_chainId') {
          if (isDebug) {
            console.log(
              '[storagehub-sdk][debug] intercept eth_chainId ->',
              expectedChainIdHex,
            );
          }
          return expectedChainIdHex;
        }
        const result = await instance.request(args);
        if (
          isDebug &&
          typeof result === 'string' &&
          result.includes('eip155:')
        ) {
          console.log('[storagehub-sdk][debug] CAIP-ish RPC result', {
            method: args.method,
            result,
          });
        }
        return result;
      },
    };
  }) as unknown as Transport;

  return createWalletClient({
    account: wagmiWalletClient.account ?? undefined,
    chain,
    transport: wrappedTransport,
  }) as unknown as WalletClient;
}

function createClient(
  chain: ChainConfig,
  walletClient: WalletClient,
): StorageHubClientType {
  const viemChain = createViemChain(chain);
  const sdkWalletClient = createSdkWalletClient({
    wagmiWalletClient: walletClient,
    chainId: chain.id,
    chain: viemChain as Chain,
  });

  return new StorageHubClient({
    rpcUrl: chain.http,
    chain: viemChain as Chain,
    walletClient: sdkWalletClient,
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
