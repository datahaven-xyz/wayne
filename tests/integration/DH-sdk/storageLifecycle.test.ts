import { initWasm, ReplicationLevel } from '@storagehub-sdk/core';
import {
  createInMemoryFile,
  getClients,
  readStreamBytes,
  waitForBucket,
} from 'tests/integration/utils/sdk.utils';
import { beforeAll, describe, expect, it } from 'vitest';
import { getChainConfig } from '@/config/chains.config';
import { ChainKey } from '@/config/config.constants';
import { mspService } from '@/services/mspService';
import { storageHubService } from '@/services/storageHubService';

const TEST_CHAIN_KEYS: ChainKey[] = [ChainKey.STAGENET];

const TEST_FILE_NAME = 'test.txt';

function createBucketName(chainKey: ChainKey): string {
  return `integration-tests-dh-lifecycle-test-${String(chainKey).toLowerCase()}`;
}

describe('Storage Asset Lifecycle', () => {
  beforeAll(async () => {
    await initWasm();
  });

  describe.each(TEST_CHAIN_KEYS)('create bucket on %s', (chainKey) => {
    const chainConfig = getChainConfig(chainKey);

    let mspClient: Awaited<ReturnType<typeof getClients>>['mspClient'];
    let address: Awaited<ReturnType<typeof getClients>>['address'];
    let publicClient: Awaited<ReturnType<typeof getClients>>['publicClient'];
    let storageHubClient: Awaited<
      ReturnType<typeof getClients>
    >['storageHubClient'];
    let bucketName: string;
    let createdBucket: Awaited<ReturnType<typeof waitForBucket>>;

    beforeAll(async () => {
      const clients = await getClients(chainConfig);

      mspClient = clients.mspClient;
      address = clients.address;
      publicClient = clients.publicClient;
      storageHubClient = clients.storageHubClient;

      bucketName = createBucketName(chainKey);
    });

    it(`checks bucket does not exist for ${chainKey}`, async (): Promise<void> => {
      expect(mspClient).toBeDefined();
      expect(address).toBeDefined();
      expect(publicClient).toBeDefined();
      expect(storageHubClient).toBeDefined();

      // 1. Check that the bucket does not exist ========================================================
      console.log('check if bucket exists', bucketName);

      const bucketList = await mspService.getBucketList(mspClient);
      console.log('bucketList = ', bucketList);

      expect(
        bucketList.find((bucket) => bucket.name === bucketName),
      ).toBeUndefined();
    });

    it(`creates bucket for ${chainKey}`, async (): Promise<void> => {
      // 2. Create the bucket ========================================================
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

      createdBucket = await waitForBucket(bucketName, mspClient);
      expect(createdBucket).toBeDefined();
      expect(createdBucket.name).toBe(bucketName);
      expect(createdBucket.isPublic).toBe(false);
      expect(createdBucket.fileCount).toBe(0);
      expect(createdBucket.root).toBe('');
      expect(createdBucket.sizeBytes).toBe(0);
      expect(createdBucket.valuePropId).toBe(valuePropositionId);
    });

    it(`uploads file to bucket for ${chainKey}`, async (): Promise<void> => {
      // 3. Upload a file to the bucket ========================================================
      const { fileManager } = createInMemoryFile(TEST_FILE_NAME);
      const fingerprint = await fileManager?.getFingerprint();
      const fingerprintHex = fingerprint?.toHex();
      const fileSize = await fileManager?.getFileSize();
      const peerIDs = await mspService.getPeerIDs(mspClient);

      const hash = await storageHubService.issueStorageRequest({
        client: storageHubClient,
        mspId: chainConfig.mspId,
        bucketId: createdBucket.bucketId,
        fileLocation: TEST_FILE_NAME,
        fingerprint: fingerprintHex,
        fileSize: BigInt(fileSize),
        peerIds: peerIDs,
        replicas: 1,
        replicationLevel: ReplicationLevel.Custom,
      });

      const result = await mspService.uploadFile({
        client: mspClient,
        bucketId: createdBucket.bucketId,
        fileKey: hash,
        fileManager: fileManager,
        address: address,
        fileLocation: TEST_FILE_NAME,
      });

      // check if file is in bucket
      const files = await mspService.getFileList(
        mspClient,
        createdBucket.bucketId,
      );

      expect(fileInBucket).toBeDefined();
      expect(fileInBucket.length).toBe(1);
      expect(fileInBucket[0].name).toBe('test.txt');
      expect(fileInBucket[0].size).toBe(fileSize);
      expect(fileInBucket[0].fingerprint).toBe(fingerprintHex);
      expect(fileInBucket[0].hash).toBe(hash);
    });

    it(`downloads file from bucket for ${chainKey}`, async (): Promise<void> => {
      // 3. Upload a file to the bucket ========================================================

      const file = await mspService.downloadByKey(mspClient, hash);
      expect(file).toBeDefined();

      const { totalBytes } = await readStreamBytes(file);
      expect(totalBytes).toBeGreaterThan(0);
      expect(totalBytes).toBe(Number(fileSize));
    });
  });
});
