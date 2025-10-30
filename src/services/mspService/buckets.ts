import type { MspClient } from '@storagehub-sdk/msp-client';
import {
  mapBucket,
  mapBuckets,
} from '@/services/mspService/mappers/bucket.mapper';
import { printMspError } from '@/services/mspService/mspError.utils';
import type { DappBucket } from '@/services/mspService/types';

export async function getBucketList(client: MspClient): Promise<DappBucket[]> {
  try {
    const buckets = await client.buckets.listBuckets();
    console.log('getBucketList buckets = ', buckets);

    return mapBuckets(buckets);
  } catch (error) {
    printMspError(error, '❌ Get bucket list failed');
    throw error;
  }
}

export async function getBucket(
  client: MspClient,
  bucketId: string,
): Promise<DappBucket> {
  try {
    const bucket = await client.buckets.getBucket(bucketId);
    return mapBucket(bucket);
  } catch (error) {
    printMspError(error, '❌ Get bucket failed');
    throw error;
  }
}
