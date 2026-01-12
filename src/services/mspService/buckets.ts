import type { MspClient } from '@storagehub-sdk/msp-client';
import {
  mapBucket,
  mapBuckets,
} from '@/services/mspService/mappers/bucket.mapper';
import {
  isMspBucketNotFoundError,
  printMspError,
} from '@/services/mspService/mspError.utils';
import type { DappBucket } from '@/services/mspService/types';
import { isWindowDefined } from '@/utils/window';

export async function getBucketList(client: MspClient): Promise<DappBucket[]> {
  try {
    const buckets = await client.buckets.listBuckets();
    isWindowDefined() && console.log('🔄 getBucketList buckets = ', buckets);

    return mapBuckets(buckets);
  } catch (error) {
    printMspError(error, '❌ Get bucket list failed');
    throw error;
  }
}

export async function getBucket(
  client: MspClient,
  bucketId: string,
): Promise<DappBucket | null> {
  try {
    const bucket = await client.buckets.getBucket(bucketId);
    isWindowDefined() && console.log('🔄 getBucket bucket = ', bucket);

    return mapBucket(bucket);
  } catch (error) {
    if (isMspBucketNotFoundError(error)) {
      printMspError(error, '⚠️ Bucket not found');
      return null;
    }

    printMspError(error, '❌ Get bucket failed');
    throw error;
  }
}
