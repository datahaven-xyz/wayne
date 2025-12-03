import { initWasm } from '@storagehub-sdk/core';
import { getClients, waitForBucket } from 'tests/integration/utils/sdk.utils';
import { beforeAll, describe, expect, it } from 'vitest';
import { getChainConfig } from '@/config/chains.config';
import { ChainKey } from '@/config/config.constants';
import { mspService } from '@/services/mspService';
import { storageHubService } from '@/services/storageHubService';

const TEST_CHAIN_KEYS: ChainKey[] = [ChainKey.STAGENET];

function createBucketName(chainKey: ChainKey): string {
  return `integration-tests-dh-lifecycle-test-${String(chainKey).toLowerCase()}`;
}

describe('Storage Asset Lifecycle', () => {
  beforeAll(async () => {
    await initWasm();
  });

  it.each(
    TEST_CHAIN_KEYS,
  )('should complete the lifecycle on %s', async (chainKey) => {
    const chainConfig = getChainConfig(chainKey);

    const { mspClient, address, publicClient, storageHubClient } =
      await getClients(chainConfig);

    expect(mspClient).toBeDefined();
    expect(address).toBeDefined();
    expect(publicClient).toBeDefined();
    expect(storageHubClient).toBeDefined();

    // Check that the bucket does not exist
    const bucketName = createBucketName(chainKey);
    console.log('check if bucket exists', bucketName);

    const bucketList = await mspService.getBucketList(mspClient);
    console.log('bucketList = ', bucketList);

    expect(
      bucketList.find((bucket) => bucket.name === bucketName),
    ).toBeUndefined();

    const valueProposition = await mspService.getValuePropositions(mspClient);
    const valuePropositionId = valueProposition?.[0]?.id as `0x${string}`;
    const bucket = await storageHubService.createBucket(
      storageHubClient,
      bucketName,
      chainConfig.mspId,
      false,
      valuePropositionId,
    );
    expect(bucket).toBeDefined();
    const createdBucket = await waitForBucket(bucketName, mspClient);
    expect(createdBucket).toBeDefined();
    expect(createdBucket.name).toBe(bucketName);
    expect(createdBucket.isPublic).toBe(false);
    expect(createdBucket.fileCount).toBe(0);
    expect(createdBucket.root).toBe('');
    expect(createdBucket.sizeBytes).toBe(0);
    expect(createdBucket.valuePropId).toBe(valuePropositionId);
  });
});
