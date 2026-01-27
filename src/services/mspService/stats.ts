import type { MspClient } from '@storagehub-sdk/msp-client';
import { getBucketList } from '@/services/mspService/buckets';
import { getFileList } from '@/services/mspService/files';
import { printMspError } from '@/services/mspService/mspError.utils';
import { type DappStorageStats, isFolder } from '@/services/mspService/types';

type BucketStats = {
  totalFiles: number;
  totalSizeBytes: number;
};

async function getBucketStats(
  client: MspClient,
  bucketId: string,
  path?: string,
): Promise<BucketStats> {
  const entries = await getFileList(client, bucketId, path);
  let totalFiles = 0;
  let totalSizeBytes = 0;

  for (const entry of entries) {
    if (isFolder(entry)) {
      const childPath = path ? `${path}/${entry.name}` : entry.name;
      const childStats = await getBucketStats(client, bucketId, childPath);
      totalFiles += childStats.totalFiles;
      totalSizeBytes += childStats.totalSizeBytes;
      continue;
    }

    totalFiles += 1;
    totalSizeBytes += entry.sizeBytes;
  }

  return { totalFiles, totalSizeBytes };
}

export async function getStorageStats(
  client: MspClient,
): Promise<DappStorageStats> {
  try {
    const buckets = await getBucketList(client);
    const bucketStats = await Promise.all(
      buckets.map((bucket) => getBucketStats(client, bucket.bucketId)),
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
    printMspError(error, '❌ Get storage stats failed');
    throw error;
  }
}
