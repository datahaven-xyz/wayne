import type {
  NonceResponse,
  Session,
  UploadOptions,
  UserInfo,
} from '@storagehub-sdk/msp-client';
import { MspClient, type SessionProvider } from '@storagehub-sdk/msp-client';
import type { WalletClient } from 'viem';
import {
  mapBucket,
  mapBuckets,
} from '@/services/mspService/mappers/bucket.mapper';
import { mapDownloadResult } from '@/services/mspService/mappers/download.mapper';
import { mapFileInfo } from '@/services/mspService/mappers/fileInfo.mapper';
import { mapFileEntryToFileInfo } from '@/services/mspService/mappers/files.mapper';
import { mapHealth } from '@/services/mspService/mappers/health.mapper';
import { mapMspInfo } from '@/services/mspService/mappers/info.mapper';
import { mapPaymentStreams } from '@/services/mspService/mappers/paymentStreams.mapper';
import { mapValuePropositions } from '@/services/mspService/mappers/prepositions.mapper';
import { mapUploadReceipt } from '@/services/mspService/mappers/upload.mapper';
import {
  isMspBucketNotFoundError,
  printMspError,
} from '@/services/mspService/mspError.utils';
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
import { isFolder } from '@/services/mspService/types';
import type { HexString } from '@/types/hex';
import { parsePeerIDsFromMspInfo } from '@/utils/msp';
import { isWindowDefined } from '@/utils/window';

const prefix = '[MspService]';

interface UploadFileParams {
  file: File;
  bucketId: HexString;
  fileKey: HexString;
  fingerprint: HexString;
  address: HexString;
  fileLocation: string;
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
    try {
      const client = await MspClient.connect({ baseUrl }, sessionProvider);
      return new MspService(client);
    } catch (error) {
      printMspError(error, `❌ ${prefix} Create client failed`);
      throw error;
    }
  }

  async SIWE(
    walletClient: WalletClient,
    domain: string,
    uri: string,
  ): Promise<Session> {
    try {
      return await this.client.auth.SIWE(walletClient, domain, uri);
    } catch (error) {
      printMspError(error, `❌ ${prefix} SIWE failed`);
      throw error;
    }
  }

  async createNonce(
    address: string,
    chainId: number,
    domain: string,
    uri: string,
  ): Promise<NonceResponse> {
    try {
      const nonce = await this.client.auth.getNonce(
        address,
        chainId,
        domain,
        uri,
      );
      console.log('✅ getNonce success nonce = ', nonce);
      return nonce;
    } catch (error) {
      printMspError(error, `❌ ${prefix} Get nonce failed`);
      throw error;
    }
  }

  async verifySignature(message: string, signature: string): Promise<Session> {
    try {
      return await this.client.auth.verify(message, signature);
    } catch (error) {
      printMspError(error, `❌ ${prefix} Verify failed`);
      throw error;
    }
  }

  async getUserProfile(): Promise<UserInfo> {
    try {
      const userInfo = await this.client.auth.getProfile();
      isWindowDefined() && console.log('🔄 getProfile useInfo = ', userInfo);
      return userInfo;
    } catch (error) {
      printMspError(error, `❌ ${prefix} Get profile failed`);
      throw error;
    }
  }

  async getHealthStatus(): Promise<DappMspHealth> {
    try {
      const resp = await this.client.info.getHealth();
      return mapHealth(resp);
    } catch (error) {
      printMspError(error, `❌ ${prefix} Get health failed`);
      throw error;
    }
  }

  async listBuckets(): Promise<DappBucket[]> {
    try {
      const buckets = await this.client.buckets.listBuckets();
      isWindowDefined() && console.log('🔄 getBucketList buckets = ', buckets);
      return mapBuckets(buckets);
    } catch (error) {
      printMspError(error, `❌ ${prefix} Get bucket list failed`);
      throw error;
    }
  }

  async getBucketById(bucketId: string): Promise<DappBucket | null> {
    try {
      const bucket = await this.client.buckets.getBucket(bucketId);
      isWindowDefined() && console.log('🔄 getBucket bucket = ', bucket);
      return mapBucket(bucket);
    } catch (error) {
      if (isMspBucketNotFoundError(error)) {
        printMspError(error, '⚠️ Bucket not found');
        return null;
      }

      printMspError(error, `❌ ${prefix} Get bucket failed`);
      throw error;
    }
  }

  async getFileList(
    bucketId: string,
    path?: string,
  ): Promise<DappFileOrFolder[]> {
    try {
      const result = await this.client.buckets.getFiles(bucketId, {
        path: path,
      });
      isWindowDefined() && console.log('🔄 getFileList result = ', result);
      return mapFileEntryToFileInfo(result);
    } catch (error) {
      printMspError(error, `❌ ${prefix} Get files failed`);
      throw error;
    }
  }

  async uploadFile(
    params: UploadFileParams,
    options?: UploadOptions,
  ): Promise<DappUploadReceipt> {
    try {
      console.log('▶️ MSP Service: uploadFile start');
      const uploadResponse = await this.client.files.uploadFile(
        params.bucketId,
        params.fileKey,
        params.file.stream(),
        params.fingerprint,
        params.address,
        params.fileLocation,
        options,
      );
      isWindowDefined() &&
        console.log('✅uploadFile uploadResponse = ', uploadResponse);
      return mapUploadReceipt(uploadResponse);
    } catch (error) {
      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ mspService.ts:200 ░▒▒▓▓████████████████████\x1b[0m',
      );
      console.log('* error = ');
      console.log(error);
      console.log(
        '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
      );
      printMspError(error, `❌ ${prefix} Upload file failed`);
      throw error;
    }
  }

  async downloadByKey(fileKey: string): Promise<DappDownloadResult> {
    try {
      const downloadResponse = await this.client.files.downloadFile(fileKey);
      isWindowDefined() &&
        console.log('🔄 downloadByKey downloadResponse = ', downloadResponse);
      return mapDownloadResult(downloadResponse);
    } catch (error) {
      printMspError(error, `❌ ${prefix} Download file failed`);
      throw error;
    }
  }

  getDownloadUrl(fileKey: string): string {
    // TODO: Use SDK to get download url when it is available
    return `${this.client.config.baseUrl}/download/${fileKey}`;
  }

  async getFileInfo(
    bucketId: HexString,
    fileKey: HexString,
  ): Promise<DappFileInfo> {
    try {
      const fileInfo = await this.client.files.getFileInfo(bucketId, fileKey);
      isWindowDefined() && console.log('🔄 getFileInfo fileInfo = ', fileInfo);
      return mapFileInfo(fileInfo);
    } catch (error) {
      printMspError(error, `❌ ${prefix} Get file info failed`);
      throw error;
    }
  }

  async listPaymentStreams(): Promise<{ streams: DappPaymentStream[] }> {
    try {
      const result = await this.client.info.getPaymentStreams();
      return mapPaymentStreams(result);
    } catch (error) {
      printMspError(error, `❌ ${prefix} Get payment streams failed`);
      throw error;
    }
  }

  async getServiceInfo(): Promise<DappMspInfo> {
    try {
      const info = await this.client.info.getInfo();
      return mapMspInfo(info);
    } catch (error) {
      printMspError(error, `❌ ${prefix} Get info failed`);
      throw error;
    }
  }

  async listValuePropositions(): Promise<DappValuePreposition[]> {
    try {
      const result = await this.client.info.getValuePropositions();
      return mapValuePropositions(result);
    } catch (error) {
      printMspError(error, `❌ ${prefix} Get propositions failed`);
      throw error;
    }
  }

  async getPeerIDs(): Promise<string[]> {
    try {
      const info = await this.client.info.getInfo();
      return parsePeerIDsFromMspInfo(mapMspInfo(info));
    } catch (error) {
      printMspError(error, `❌ ${prefix} Get peer IDs failed`);
      throw error;
    }
  }

  async getStorageStats(): Promise<DappStorageStats> {
    try {
      const buckets = await this.listBuckets();
      const bucketStats = await Promise.all(
        buckets.map((bucket) => this.getBucketStats(bucket.bucketId)),
      );

      const totals = bucketStats.reduce<DappStorageStats>(
        (accumulator, stats) => ({
          totalBuckets: accumulator.totalBuckets + 1,
          totalFiles: accumulator.totalFiles + stats.totalFiles,
          totalSizeBytes: accumulator.totalSizeBytes + stats.totalSizeBytes,
        }),
        {
          totalBuckets: 0,
          totalFiles: 0,
          totalSizeBytes: 0,
        },
      );

      return totals;
    } catch (error) {
      printMspError(error, `❌ ${prefix} Get storage stats failed`);
      throw error;
    }
  }

  private async getBucketStats(
    bucketId: string,
    path?: string,
  ): Promise<{ totalFiles: number; totalSizeBytes: number }> {
    const entries = await this.getFileList(bucketId, path);
    let totalFiles = 0;
    let totalSizeBytes = 0;

    for (const entry of entries) {
      if (isFolder(entry)) {
        const childPath = path ? `${path}/${entry.name}` : entry.name;
        const childStats = await this.getBucketStats(bucketId, childPath);
        totalFiles += childStats.totalFiles;
        totalSizeBytes += childStats.totalSizeBytes;
        continue;
      }

      totalFiles += 1;
      totalSizeBytes += entry.sizeBytes;
    }

    return { totalFiles, totalSizeBytes };
  }
}
