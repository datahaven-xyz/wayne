import type { H256 } from '@polkadot/types/interfaces';
import type { FileManager } from '@storagehub-sdk/core';
import type {
  MspClient,
  NonceResponse,
  Session,
  SessionProvider,
  UserInfo,
} from '@storagehub-sdk/msp-client';
import type { WalletClient } from 'viem';
import { getBucket, getBucketList } from '@/services/mspService/buckets';
import { createClient } from '@/services/mspService/client';
import {
  downloadByKey,
  getDownloadUrl,
  getFileInfo,
  getFileList,
  uploadFile,
} from '@/services/mspService/files';
import {
  getHealth,
  getInfo,
  getPaymentStreams,
  getPeerIDs,
  getValuePropositions,
} from '@/services/mspService/info';
import { getStorageStats } from '@/services/mspService/stats';
import type {
  DappBucket,
  DappDownloadResult,
  DappFileInfo,
  DappFileOrFolder,
  DappMspHealth,
  DappMspInfo,
  DappPaymentStream,
  DappStorageStats,
  DappUploadReceipt,
  DappValuePreposition,
} from '@/services/mspService/types';
import { getNonce, getProfile, SIWE, verify } from './auth';

interface UploadFileParams {
  bucketId: string;
  fileKey: H256;
  address: string;
  fileLocation: string;
  fileManager: FileManager;
}

export class MspService {
  private readonly client: MspClient;

  constructor(client: MspClient) {
    this.client = client;
  }

  get config() {
    return this.client.config;
  }

  static async create(
    baseUrl: string,
    sessionProvider: SessionProvider | undefined = async () => undefined,
  ): Promise<MspService> {
    const client = await createClient(baseUrl, sessionProvider);
    return new MspService(client);
  }

  SIWE(
    walletClient: WalletClient,
    domain: string,
    uri: string,
  ): Promise<Session> {
    return SIWE(this.client, walletClient, domain, uri);
  }

  getNonce(
    address: string,
    chainId: number,
    domain: string,
    uri: string,
  ): Promise<NonceResponse> {
    return getNonce(this.client, address, chainId, domain, uri);
  }

  verify(message: string, signature: string): Promise<Session> {
    return verify(this.client, message, signature);
  }

  getProfile(): Promise<UserInfo> {
    return getProfile(this.client);
  }

  getHealth(): Promise<DappMspHealth> {
    return getHealth(this.client);
  }

  getBucketList(): Promise<DappBucket[]> {
    return getBucketList(this.client);
  }

  getFileList(bucketId: string, path?: string): Promise<DappFileOrFolder[]> {
    return getFileList(this.client, bucketId, path);
  }

  getBucket(bucketId: string): Promise<DappBucket | null> {
    return getBucket(this.client, bucketId);
  }

  uploadFile(params: UploadFileParams): Promise<DappUploadReceipt> {
    return uploadFile({ client: this.client, ...params });
  }

  downloadByKey(fileKey: string): Promise<DappDownloadResult> {
    return downloadByKey(this.client, fileKey);
  }

  getDownloadUrl(fileKey: string): string {
    return getDownloadUrl(this.client, fileKey);
  }

  getFileInfo(bucketId: string, fileKey: string): Promise<DappFileInfo> {
    return getFileInfo(this.client, bucketId, fileKey);
  }

  getPaymentStreams(): Promise<{ streams: DappPaymentStream[] }> {
    return getPaymentStreams(this.client);
  }

  getInfo(): Promise<DappMspInfo> {
    return getInfo(this.client);
  }

  getValuePropositions(): Promise<DappValuePreposition[]> {
    return getValuePropositions(this.client);
  }

  getPeerIDs(): Promise<string[]> {
    return getPeerIDs(this.client);
  }

  getStorageStats(): Promise<DappStorageStats> {
    return getStorageStats(this.client);
  }
}
