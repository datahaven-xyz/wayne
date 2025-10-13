export type DappVirtualFolder = {
  name: string;
  type: 'virtual-folder';
};

export type DappFile = {
  name: string;
  type: 'file';
  sizeBytes: number;
  fileKey: string;
};
export type DappFolder = {
  name: string;
  type: 'folder';
};

export type DappFileOrFolder = DappFile | DappFolder;
export type FilesAndVirtualFolders = DappFileOrFolder | DappVirtualFolder;

// ts-unused-exports:disable-next-line
export function isFile(params: FilesAndVirtualFolders): params is DappFile {
  return params.type === 'file';
}

export function isFolder(params: FilesAndVirtualFolders): params is DappFolder {
  return params.type === 'folder';
}

export const isVirtualFolder = (
  file: FilesAndVirtualFolders,
): file is DappVirtualFolder => {
  return file.type === 'virtual-folder';
};

export interface MspBucket {
  bucketId: string;
  name: string;
  isPublic: boolean;
  fileCount: number;
  root: string;
  sizeBytes: number;
  valuePropId: string;
}

export interface MspUploadReceipt {
  bucketId: string;
  fileKey: string;
  fingerprint: string;
  location: string;
  status: string;
}

export interface MspDownloadResult {
  status: number;
  contentType?: string | null;
  contentRange?: string | null;
  contentLength?: number | null;
  stream: ReadableStream<Uint8Array>;
}

export interface MspNonce {
  message: string;
}

export interface MspVerifyResult {
  token: string;
  user?: { address: string };
}

export interface MspHealth {
  status?: string;
  lastChecked?: string;
  components?: Record<string, { status: string; details?: string }>;
}

export type MspInfo = {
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
