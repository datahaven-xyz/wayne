import { getNonce, getProfile, SIWE, verify } from '@/services/mspService/auth';
import { getBucket, getBucketList } from '@/services/mspService/buckets';
import { createClient } from '@/services/mspService/client';
import {
  downloadByKey,
  getFileInfo,
  getFileList,
  uploadFile,
} from '@/services/mspService/files';
import {
  getHealth,
  getInfo,
  getPaymentStreams,
  getPeerIDs,
  getStats,
  getValuePropositions,
} from '@/services/mspService/info';

export const mspService = {
  SIWE,
  createClient,
  getHealth,
  getBucketList,
  getFileList,
  getBucket,
  uploadFile,
  downloadByKey,
  getNonce,
  verify,
  getProfile,
  getFileInfo,
  getPaymentStreams,
  getInfo,
  getStats,
  getValuePropositions,
  getPeerIDs,
} as const;
