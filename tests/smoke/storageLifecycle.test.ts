import { join } from 'node:path';
import { initWasm } from '@storagehub-sdk/core';
import pRetry from 'p-retry';
import { TEST_FILE_NAME } from 'tests/constants';
import { getDeterministicBucketName } from 'tests/e2e/utils/buckets';
import {
  deleteFileIfExists,
  ensureStorageRequestExists,
  getClients,
  prepareFileUploadContext,
  readStreamBytes,
  waitForBucket,
  waitForBucketDeleted,
  waitForFileDeletedFromBucket,
  waitForFileInBucket,
  waitForFileReady,
} from 'tests/integration/utils/sdk.utils';
import type { PublicClient } from 'viem';
import { beforeAll, describe, expect, it } from 'vitest';
import { getChainConfig } from '@/config/chains.config';
import { ChainKey } from '@/config/config.constants';
import { MspService } from '@/services/mspService';
import type { DappBucket, DappFileOrFolder } from '@/services/mspService/types';
import { storageHubService } from '@/services/storageHubService';
import type { HexString } from '@/types/hex';

declare module 'vitest' {
  interface TaskMeta {
    bucketId?: string;
    bucketName?: string;
    chainKey?: ChainKey;
    deleteBucketTxHash?: string;
    deleteFileTxHash?: string;
    fileKey?: string;
    fileName?: string;
    fileSize?: number;
    fingerprintHex?: string;
    valuePropositionId?: `0x${string}`;
  }
}

const SCHEDULED_POSTFIX = process.env.E2E_SCHEDULED_POSTFIX ?? '';
const chainKeys = process.env.SMOKE_TEST_CHAIN_KEYS?.split(',') as ChainKey[];

const TEST_CHAIN_KEYS: ChainKey[] = chainKeys ?? [
  ChainKey.STAGENET,
  ChainKey.TESTNET,
];
const TEST_TIMEOUT = 1000 * 60 * 30; // 30 minutes

const testFilePath = join(
  process.cwd(),
  'tests/integration/data',
  TEST_FILE_NAME,
);

function createBucketName(chainKey: ChainKey): string {
  return `dh-smoke-${String(chainKey).toLowerCase()}-${getDeterministicBucketName()}${SCHEDULED_POSTFIX}`;
}

async function getGasOverrides(publicClient: PublicClient) {
  const { maxFeePerGas, maxPriorityFeePerGas } =
    await publicClient.estimateFeesPerGas();

  if (!maxFeePerGas && !maxPriorityFeePerGas) {
    return undefined;
  }

  return { maxFeePerGas, maxPriorityFeePerGas };
}

describe.sequential('Storage Asset Lifecycle', () => {
  beforeAll(async () => {
    await initWasm();
  });

  describe.for(TEST_CHAIN_KEYS.map((key) => [key]))(' %s', ([chainKey]) => {
    const chainConfig = getChainConfig(chainKey);

    let mspClient: Awaited<ReturnType<typeof getClients>>['mspClient'];
    let address: Awaited<ReturnType<typeof getClients>>['address'];
    let publicClient: Awaited<ReturnType<typeof getClients>>['publicClient'];
    let storageHubClient: Awaited<
      ReturnType<typeof getClients>
    >['storageHubClient'];
    let service: MspService;
    let bucketName: string;
    let createdBucket: Awaited<ReturnType<typeof waitForBucket>>;
    let uploadedFileKey: HexString;
    let uploadedFileSize: number;
    let fileUploadContext: Awaited<ReturnType<typeof prepareFileUploadContext>>;

    let cleanupPassed = false;
    // Track test status to conditionally run subsequent tests
    let step1Passed = false;
    let step2Passed = false;
    let step3Passed = false;
    let step4Passed = false;

    beforeAll(async () => {
      const clients = await getClients(chainConfig);

      mspClient = clients.mspClient;
      address = clients.address;
      publicClient = clients.publicClient;
      storageHubClient = clients.storageHubClient;
      service = new MspService(mspClient);

      bucketName = createBucketName(chainKey);
    });

    it.sequential(
      `should delete bucket or file if it exists for ${chainKey}`,
      async ({ task }): Promise<void> => {
        task.meta.chainKey = chainKey;
        task.meta.bucketName = bucketName;
        task.meta.fileName = TEST_FILE_NAME;
        console.log(
          `🧪🧪🧪 Starting cleanup for ${chainKey} and bucket ${bucketName} 🧪🧪🧪`,
        );
        expect(storageHubClient).toBeDefined();
        expect(publicClient).toBeDefined();

        const bucketList = await service.listBuckets();
        const existingBucket = bucketList.find(
          (bucket: DappBucket) => bucket.name === bucketName,
        );

        task.meta.bucketId = existingBucket?.bucketId;

        if (!existingBucket) {
          cleanupPassed = true;
          return;
        }

        const gasOverrides = await getGasOverrides(publicClient);

        await deleteFileIfExists({
          mspClient,
          storageHubClient,
          bucketId: existingBucket.bucketId,
          fileName: TEST_FILE_NAME,
          chainKey,
          timeoutMs: TEST_TIMEOUT,
          gasOverrides,
        });

        const deleteBucketTxHash = await storageHubService.deleteBucket(
          storageHubClient,
          existingBucket.bucketId,
          gasOverrides,
        );

        task.meta.deleteBucketTxHash = deleteBucketTxHash;

        expect(deleteBucketTxHash).toBeDefined();

        await waitForBucketDeleted({
          bucketName,
          client: mspClient,
          chainKey,
        });

        const bucketListAfterDeletion = await service.listBuckets();
        expect(
          bucketListAfterDeletion.find(
            (bucket: DappBucket) => bucket.name === bucketName,
          ),
        ).toBeUndefined();

        cleanupPassed = true;
      },
      TEST_TIMEOUT,
    );

    it.sequential(
      `checks bucket does not exist for ${chainKey}`,
      async ({ task, ...context }): Promise<void> => {
        if (!cleanupPassed) {
          context.skip();
          return;
        }

        task.meta.chainKey = chainKey;
        task.meta.bucketName = bucketName;
        task.meta.fileName = TEST_FILE_NAME;

        console.log(
          `🧪🧪🧪 Checking if bucket exists for ${chainKey} and bucket ${bucketName} 🧪🧪🧪`,
        );

        expect(mspClient).toBeDefined();
        expect(address).toBeDefined();
        expect(publicClient).toBeDefined();
        expect(storageHubClient).toBeDefined();

        // 1. Check that the bucket does not exist ========================================================
        console.log('check if bucket exists', bucketName);

        const bucketList = await service.listBuckets();

        expect(
          bucketList.find((bucket: DappBucket) => bucket.name === bucketName),
        ).toBeUndefined();

        // Mark step 1 as passed if we reach here without throwing
        step1Passed = true;
      },
      TEST_TIMEOUT,
    );

    it.sequential(
      `creates bucket for ${chainKey}`,
      async ({ task, ...context }): Promise<void> => {
        console.log(
          `🧪🧪🧪 Creating bucket for ${chainKey} and bucket ${bucketName} 🧪🧪🧪`,
        );

        // Skip if previous step didn't pass
        if (!step1Passed) {
          context.skip();
          return;
        }

        task.meta.chainKey = chainKey;
        task.meta.bucketName = bucketName;
        task.meta.fileName = TEST_FILE_NAME;

        // 2. Create the bucket ========================================================
        const valueProposition = await service.listValuePropositions();
        const valuePropositionId = valueProposition?.[0]?.id as `0x${string}`;
        task.meta.valuePropositionId = valuePropositionId;

        const gasOverrides = await getGasOverrides(publicClient);
        const bucket = await storageHubService.createBucket(
          storageHubClient,
          bucketName,
          chainConfig.mspId,
          false,
          valuePropositionId,
          gasOverrides,
        );

        expect(bucket).toBeDefined();

        // Wait for bucket to appear in the bucket list
        createdBucket = await waitForBucket({
          bucketName,
          client: mspClient,
          chainKey,
          timeoutMs: 60000,
        });
        task.meta.bucketId = createdBucket.bucketId;

        expect(createdBucket).toBeDefined();
        expect(createdBucket.name).toBe(bucketName);
        expect(createdBucket.isPublic).toBe(true);
        expect(createdBucket.fileCount).toBe(0);
        expect(createdBucket.root).toBe(
          '0x0000000000000000000000000000000000000000000000000000000000000000',
        );
        expect(createdBucket.sizeBytes).toBe(0);
        expect(createdBucket.valuePropId).toBe(valuePropositionId);

        // Mark step 2 as passed if we reach here without throwing
        step2Passed = true;
      },
      TEST_TIMEOUT,
    );

    it.sequential(
      `uploads file to bucket for ${chainKey}`,
      async ({ task, ...context }): Promise<void> => {
        console.log(
          `🧪🧪🧪 Uploading file to bucket for ${chainKey} and bucket ${bucketName} and file ${TEST_FILE_NAME} 🧪🧪🧪`,
        );

        // Skip if previous step didn't pass
        if (!step2Passed) {
          context.skip();
          return;
        }

        task.meta.chainKey = chainKey;
        task.meta.bucketName = bucketName;
        task.meta.bucketId = createdBucket.bucketId;
        task.meta.fileName = TEST_FILE_NAME;

        await deleteFileIfExists({
          mspClient,
          storageHubClient,
          bucketId: createdBucket.bucketId,
          fileName: TEST_FILE_NAME,
          chainKey,
          timeoutMs: TEST_TIMEOUT,
        });

        // 3. Prepare upload context and storage request ========================================================
        fileUploadContext = await prepareFileUploadContext({
          filePath: testFilePath,
          bucketId: createdBucket.bucketId,
          fileLocation: TEST_FILE_NAME,
          address,
        });
        task.meta.fileKey = fileUploadContext.fileKey;
        task.meta.fileSize = fileUploadContext.file.size;
        task.meta.fingerprintHex = fileUploadContext.fingerprintHex;

        const gasOverrides = await getGasOverrides(publicClient);
        await ensureStorageRequestExists({
          chainConfig,
          storageHubClient,
          mspClient,
          publicClient,
          bucketId: createdBucket.bucketId,
          fileLocation: TEST_FILE_NAME,
          fileKey: fileUploadContext.fileKey,
          fingerprintHex: fileUploadContext.fingerprintHex,
          fileSize: fileUploadContext.file.size,
          gasOverrides,
        });

        await new Promise((resolve) => setTimeout(resolve, 1000));

        // 4. Upload the file to MSP ========================================================
        await pRetry(
          () =>
            service.uploadFile({
              file: fileUploadContext.file,
              bucketId: createdBucket.bucketId,
              fileKey: fileUploadContext.fileKey,
              fingerprint: fileUploadContext.fingerprintHex,
              address: address as HexString,
              fileLocation: TEST_FILE_NAME,
            }),
          {
            minTimeout: 5000,
            maxTimeout: 5000,
            retries: 5,
            onFailedAttempt: async (error) => {
              console.error(
                error,
                `‼️‼️‼️ Attempt ${error.attemptNumber} for uploading file to MSP failed. There are ${error.retriesLeft} retries left. ‼️‼️‼️`,
              );
            },
          },
        );
        uploadedFileKey = fileUploadContext.fileKey;
        uploadedFileSize = fileUploadContext.file.size;
        task.meta.fileKey = uploadedFileKey;
        task.meta.fileSize = uploadedFileSize;

        // Wait for file to appear in bucket (additional explicit wait for robustness)
        await waitForFileInBucket({
          bucketId: createdBucket.bucketId,
          fileName: TEST_FILE_NAME,
          client: mspClient,
          chainKey,
        });

        const readyFile = await waitForFileReady({
          bucketId: createdBucket.bucketId,
          fileName: TEST_FILE_NAME,
          client: mspClient,
          chainKey,
          timeoutMs: TEST_TIMEOUT,
        });

        // Verify the uploaded file
        expect(readyFile).toBeDefined();
        expect(readyFile.type).toBe('file');
        expect(readyFile.name).toBe(TEST_FILE_NAME);

        expect(readyFile.sizeBytes).toBe(uploadedFileSize);
        expect(readyFile.fileKey).toBe(uploadedFileKey);

        // Verify file info includes fingerprint
        const fileInfo = await service.getFileInfo(
          createdBucket.bucketId,
          uploadedFileKey,
        );
        expect(fileInfo.fingerprint).toBe(fileUploadContext.fingerprintHex);

        // Mark step 3 as passed if we reach here without throwing
        step3Passed = true;
      },
      TEST_TIMEOUT,
    );

    it.sequential(
      `downloads file from bucket for ${chainKey}`,
      async ({ task, ...context }): Promise<void> => {
        console.log(
          `🧪🧪🧪 Downloading file from bucket for ${chainKey} and bucket ${bucketName} and file ${TEST_FILE_NAME} 🧪🧪🧪`,
        );

        // Skip if previous step didn't pass
        if (!step3Passed) {
          context.skip();
          return;
        }

        task.meta.chainKey = chainKey;
        task.meta.bucketName = bucketName;
        task.meta.bucketId = createdBucket.bucketId;
        task.meta.fileName = TEST_FILE_NAME;
        task.meta.fileKey = uploadedFileKey;
        task.meta.fileSize = uploadedFileSize;

        // 4. Download the file from the bucket ========================================================
        expect(uploadedFileKey).toBeDefined();
        expect(uploadedFileSize).toBeGreaterThan(0);

        const file = await service.downloadByKey(uploadedFileKey);
        expect(file).toBeDefined();

        const { totalBytes } = await readStreamBytes(file);
        expect(totalBytes).toBeGreaterThan(0);
        expect(totalBytes).toBe(uploadedFileSize);
      },
      TEST_TIMEOUT,
    );

    it.sequential(
      `deletes file from bucket for ${chainKey}`,
      async ({ task, ...context }): Promise<void> => {
        console.log(
          `🧪🧪🧪 Deleting file from bucket for ${chainKey} and bucket ${bucketName} and file ${TEST_FILE_NAME} 🧪🧪🧪`,
        );

        // Skip if previous step didn't pass
        if (!step3Passed) {
          context.skip();
          return;
        }

        task.meta.chainKey = chainKey;
        task.meta.bucketName = bucketName;
        task.meta.bucketId = createdBucket.bucketId;
        task.meta.fileName = TEST_FILE_NAME;
        task.meta.fileKey = uploadedFileKey;
        task.meta.fileSize = uploadedFileSize;

        expect(uploadedFileKey).toBeDefined();

        const fileInfo = await service.getFileInfo(
          createdBucket.bucketId,
          uploadedFileKey,
        );

        const gasOverrides = await getGasOverrides(publicClient);
        const deleteFileTxHash = await storageHubService.deleteFile(
          storageHubClient,
          fileInfo,
          gasOverrides,
        );
        task.meta.deleteFileTxHash = deleteFileTxHash;

        expect(deleteFileTxHash).toBeDefined();

        await waitForFileDeletedFromBucket({
          bucketId: createdBucket.bucketId,
          fileName: TEST_FILE_NAME,
          client: mspClient,
          chainKey,
          timeoutMs: TEST_TIMEOUT,
        });

        const filesAfterDeletion = await service.getFileList(
          createdBucket.bucketId,
        );
        expect(
          filesAfterDeletion.find(
            (item: DappFileOrFolder) =>
              item.type === 'file' && item.name === TEST_FILE_NAME,
          ),
        ).toBeUndefined();

        // Mark step 4 as passed if we reach here without throwing
        step4Passed = true;
      },
      TEST_TIMEOUT,
    );

    it.sequential(
      `deletes bucket for ${chainKey}`,
      async ({ task, ...context }): Promise<void> => {
        console.log(
          `🧪🧪🧪 Deleting bucket for ${chainKey} and bucket ${bucketName} 🧪🧪🧪`,
        );

        // Skip if previous step didn't pass
        if (!step4Passed) {
          context.skip();
          return;
        }

        task.meta.chainKey = chainKey;
        task.meta.bucketName = bucketName;
        task.meta.bucketId = createdBucket.bucketId;
        task.meta.fileName = TEST_FILE_NAME;
        task.meta.fileKey = uploadedFileKey;
        task.meta.fileSize = uploadedFileSize;

        const gasOverrides = await getGasOverrides(publicClient);
        const deleteBucketTxHash = await storageHubService.deleteBucket(
          storageHubClient,
          createdBucket.bucketId,
          gasOverrides,
        );
        task.meta.deleteBucketTxHash = deleteBucketTxHash;

        expect(deleteBucketTxHash).toBeDefined();

        await waitForBucketDeleted({
          bucketName,
          client: mspClient,
          chainKey,
        });

        const bucketList = await service.listBuckets();
        expect(
          bucketList.find((bucket: DappBucket) => bucket.name === bucketName),
        ).toBeUndefined();
      },
      TEST_TIMEOUT,
    );
  });
});
