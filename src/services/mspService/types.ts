import type { PendingFile } from '@/state/pendingFiles/pendingFiles.atoms';
import type { HexString } from '@/types/hex';

export type DappVirtualFolder = {
  name: string;
  type: 'virtual-folder';
};

export const inProgressFileStatus = 'inProgress';
export const readyFileStatus = 'ready';
export const expiredFileStatus = 'expired';
export const deletionInProgressFileStatus = 'deletionInProgress';
export const revokedFileStatus = 'revoked';
export const rejectedFileStatus = 'rejected';

export type DappFileStatus =
  | typeof inProgressFileStatus
  | typeof readyFileStatus
  | typeof expiredFileStatus
  | typeof deletionInProgressFileStatus
  | typeof revokedFileStatus
  | typeof rejectedFileStatus;

export type DappFile = {
  name: string;
  type: 'file';
  sizeBytes: number;
  fileKey: HexString;
  status: DappFileStatus;
  uploadedAt: Date;
};

export type DappFolder = {
  name: string;
  type: 'folder';
};

export type DappFileOrFolder = DappFile | DappFolder;
export type DappFilesAndVirtualFolders =
  | DappFileOrFolder
  | DappVirtualFolder
  | PendingFile;

// ts-unused-exports:disable-next-line
export function isFile(params: DappFilesAndVirtualFolders): params is DappFile {
  return params.type === 'file';
}

export function isFolder(
  params: DappFilesAndVirtualFolders,
): params is DappFolder {
  return params.type === 'folder';
}

export const isVirtualFolder = (
  file: DappFilesAndVirtualFolders,
): file is DappVirtualFolder => {
  return file.type === 'virtual-folder';
};

export const isPendingFile = (
  file: DappFilesAndVirtualFolders,
): file is PendingFile => {
  return file.type === 'pending-file';
};

export interface DappBucket {
  bucketId: HexString;
  name: string;
  isPublic: boolean;
  fileCount: number;
  root: HexString;
  sizeBytes: number;
  valuePropId: HexString;
}

export interface DappStorageStats {
  totalBuckets: number;
  totalFiles: number;
  totalSizeBytes: number;
}

// ts-unused-exports:disable-next-line
export interface DappUploadReceipt {
  bucketId: HexString;
  fileKey: HexString;
  fingerprint: HexString;
  location: string;
  status: string;
}

export interface DappDownloadResult {
  status: number;
  contentType?: string | null;
  contentRange?: string | null;
  contentLength?: number | null;
  stream: ReadableStream<Uint8Array>;
}

// ts-unused-exports:disable-next-line
export interface DappMspNonce {
  message: string;
}

// ts-unused-exports:disable-next-line
export interface DappMspSIWEResult {
  token: string;
  user?: { address: string };
}

// ts-unused-exports:disable-next-line
export interface DappMspHealth {
  status?: string;
  lastChecked?: string;
  components?: Record<string, { status: string; details?: string }>;
}

// ts-unused-exports:disable-next-line
export type DappMspInfo = {
  client: string;
  version: string;
  mspId: string;
  multiaddresses: string[];
  ownerAccount: string;
  paymentAccount: string;
  status: string;
  activeSince: number;
  uptime: string;
};

export interface DappFileInfo {
  fileKey: HexString;
  fingerprint: HexString;
  bucketId: HexString;
  name?: string;
  location: string;
  size: bigint;
  isPublic: boolean;
  uploadedAt: Date;
  blockHash: HexString;
  txHash?: HexString;
}

type PaymentProviderType = 'msp' | 'bsp';

export interface DappPaymentStream {
  provider: string;
  providerType: PaymentProviderType;
  totalAmountPaid: string;
  costPerTick: string;
}

export interface DappValuePreposition {
  id: string;
  valueProp: {
    pricePerGbPerBlock: number;
    commitment: number[];
    bucketDataLimit: number;
    available: boolean;
  };
}
