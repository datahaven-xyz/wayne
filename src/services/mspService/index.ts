import { getProfile, SIWE } from '@/services/mspService/auth';
import { getBucket, getBucketList } from '@/services/mspService/buckets';
import { createClient } from '@/services/mspService/client';
import {
  downloadByKey,
  getFileList,
  uploadFile,
} from '@/services/mspService/files';
import { getHealth } from '@/services/mspService/info';

export const mspService = {
  createClient,
  getHealth,
  getBucketList,
  getFileList,
  getBucket,
  uploadFile,
  downloadByKey,
  SIWE,
  getProfile,
} as const;
