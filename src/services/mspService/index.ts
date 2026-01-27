import { getNonce, getProfile, SIWE, verify } from '@/services/mspService/auth';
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

export const mspService = {
  SIWE,
  createClient,
  getHealth,
  getBucketList,
  getFileList,
  getBucket,
  uploadFile,
  downloadByKey,
  getDownloadUrl,
  getNonce,
  verify,
  getProfile,
  getFileInfo,
  getPaymentStreams,
  getInfo,
  getValuePropositions,
  getPeerIDs,
  getStorageStats,
} as const;
