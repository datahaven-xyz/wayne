import { join } from 'node:path';
import { initWasm } from '@storagehub-sdk/core';
import type { UploadOptions } from '@storagehub-sdk/msp-client';
import {
  ensureStorageRequestExists,
  getClients,
  prepareFileUploadContext,
} from 'tests/integration/utils/sdk.utils';
import { getChainConfig } from '@/config/chains.config';
import { ChainKey } from '@/config/config.constants';
import { MspService } from '@/services/mspService';
import type { DappBucket } from '@/services/mspService/types';
import type { HexString } from '@/types/hex';
import { formatFileSize } from '@/utils/fileSize/fileSize';
import { getPercentage } from '@/utils/number';

/** Progress callback shape from SDK (not exported, so defined here) */
interface UploadProgress {
  uploadedChunks: number;
  totalChunks: number;
  uploadedBytes: number;
  totalBytes: number;
  speed: number;
  eta: number;
}

// ============================================================================
// CONFIGURATION - Modify these values for your test
// ============================================================================

/** Chain to use for upload (STAGENET, TESTNET, or LOCAL) */
const CHAIN_KEY = ChainKey.TESTNET;

/** Name of the file to upload */
const FILE_NAME = 'dh.png';

/** Path to the file you want to upload (relative to project root or absolute) */
const FILE_PATH = join(process.cwd(), 'scripts/msp/fileUpload/', FILE_NAME);

/** Name of the bucket to upload to (must exist) */
const BUCKET_NAME = 'script-uploads';

/** Destination path/name within the bucket */
const FILE_LOCATION = FILE_NAME;

/** MSP client timeout in milliseconds (10 minutes for large file uploads) */
const MSP_TIMEOUT_MS = 10 * 60 * 1000;

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function formatEta(seconds: number): string {
  if (seconds <= 0 || !Number.isFinite(seconds)) return '--';
  if (seconds < 60) return `${Math.round(seconds)}s`;
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.round(seconds % 60);
  return `${minutes}m ${remainingSeconds}s`;
}

function createUploadProgressLogger(
  startTime: number,
): (progress: UploadProgress) => void {
  let lastLogTime = 0;
  const LOG_INTERVAL_MS = 2000; // Log at most every 2 seconds

  return (progress: UploadProgress) => {
    const now = performance.now();
    if (now - lastLogTime < LOG_INTERVAL_MS) return;
    lastLogTime = now;

    const elapsedSeconds = ((now - startTime) / 1000).toFixed(1);
    const percentage = getPercentage(
      progress.uploadedBytes,
      progress.totalBytes,
    ).toFixed(1);
    const speedMbps = ((progress.speed * 8) / 1_000_000).toFixed(2);

    console.log(
      `   📊 Progress: ${percentage}% | ` +
        `${formatFileSize(progress.uploadedBytes)}/${formatFileSize(progress.totalBytes)} | ` +
        `Chunks: ${progress.uploadedChunks}/${progress.totalChunks} | ` +
        `Speed: ${speedMbps} Mbps | ` +
        `ETA: ${formatEta(progress.eta)} | ` +
        `Elapsed: ${elapsedSeconds}s`,
    );
  };
}

// ============================================================================
// MAIN UPLOAD FUNCTION
// ============================================================================

async function uploadFile() {
  console.log('🚀 Starting file upload script...\n');

  // 1. Initialize WASM (required for fingerprinting)
  console.log('📦 Initializing WASM...');
  await initWasm();
  console.log('✅ WASM initialized\n');

  // 2. Get chain configuration
  const chainConfig = getChainConfig(CHAIN_KEY);
  console.log(`🔗 Using chain: ${chainConfig.name} (${String(CHAIN_KEY)})`);
  console.log(`   MSP URL: ${chainConfig.mspUrl}`);
  console.log(`   RPC: ${chainConfig.http}\n`);

  // 3. Setup clients (mspClient, storageHubClient, publicClient)
  console.log('🔐 Setting up clients and authenticating...');
  console.log(`   ⏱️ MSP timeout: ${MSP_TIMEOUT_MS / 1000 / 60} minutes`);
  const { mspClient, address, publicClient, storageHubClient } =
    await getClients(chainConfig, { timeoutMs: MSP_TIMEOUT_MS });
  console.log(`✅ Authenticated as: ${address}\n`);

  // 4. Create MspService and find bucket
  const service = new MspService(mspClient);

  console.log(`🪣 Looking for bucket: "${BUCKET_NAME}"...`);
  const buckets = await service.listBuckets();
  const bucket = buckets.find((b: DappBucket) => b.name === BUCKET_NAME);

  if (!bucket) {
    console.log('\n📋 Available buckets:');
    buckets.forEach((b: DappBucket) => {
      console.log(`   - ${b.name} (${b.bucketId})`);
    });
    throw new Error(
      `Bucket "${BUCKET_NAME}" not found. Update BUCKET_NAME in the script.`,
    );
  }

  console.log(`✅ Found bucket: ${bucket.name}`);
  console.log(`   Bucket ID: ${bucket.bucketId}`);
  console.log(`   File count: ${bucket.fileCount}`);
  console.log(`   Size: ${bucket.sizeBytes} bytes\n`);

  // 5. Prepare file upload context
  console.log(`📁 Preparing file: ${FILE_PATH}`);
  console.log(`   Destination: ${FILE_LOCATION}`);

  const fileUploadContext = await prepareFileUploadContext({
    address,
    filePath: FILE_PATH,
    bucketId: bucket.bucketId,
    fileLocation: FILE_LOCATION,
  });

  console.log('✅ File prepared:');
  console.log(`   Size: ${fileUploadContext.file.size} bytes`);
  console.log(`   File key: ${fileUploadContext.fileKey}`);
  console.log(`   Fingerprint: ${fileUploadContext.fingerprintHex}\n`);

  // 6. Get gas overrides
  const { maxFeePerGas, maxPriorityFeePerGas } =
    await publicClient.estimateFeesPerGas();
  const gasOverrides =
    maxFeePerGas && maxPriorityFeePerGas
      ? { maxFeePerGas, maxPriorityFeePerGas }
      : undefined;

  // 7. Ensure storage request exists (creates on-chain if needed)
  console.log('📝 Checking/creating storage request...');
  const storageRequestResult = await ensureStorageRequestExists({
    chainConfig,
    storageHubClient,
    mspClient,
    publicClient,
    bucketId: bucket.bucketId,
    fileLocation: FILE_LOCATION,
    fileKey: fileUploadContext.fileKey,
    fingerprintHex: fileUploadContext.fingerprintHex,
    fileSize: fileUploadContext.file.size,
    gasOverrides,
  });

  if (storageRequestResult.storageRequestExists) {
    console.log('✅ Storage request already exists\n');
  } else {
    console.log('✅ Storage request created');
    console.log(`   Tx hash: ${storageRequestResult.txHash}\n`);
  }

  // 8. Upload file to MSP with progress tracking
  console.log('⬆️ Uploading file to MSP...');

  const uploadStartTime = performance.now();

  const uploadOptions: UploadOptions = {
    mspDistribution: false,
    onProgress: createUploadProgressLogger(uploadStartTime),
  };

  const uploadResult = await service
    .uploadFile(
      {
        file: fileUploadContext.file,
        bucketId: bucket.bucketId,
        fileKey: fileUploadContext.fileKey,
        fingerprint: fileUploadContext.fingerprintHex,
        address: address as HexString,
        fileLocation: FILE_LOCATION,
      },
      uploadOptions,
    )
    .catch((error: unknown) => {
      const elapsedMs = performance.now() - uploadStartTime;
      const elapsedSeconds = (elapsedMs / 1000).toFixed(2);
      const elapsedMinutes = (elapsedMs / 60_000).toFixed(2);
      console.error(
        `\n❌ Upload failed after ${elapsedSeconds}s (${elapsedMinutes} minutes)`,
      );
      throw error;
    });

  const uploadDurationMs = performance.now() - uploadStartTime;
  const uploadDurationSeconds = (uploadDurationMs / 1000).toFixed(2);
  const uploadDurationMinutes = (uploadDurationMs / 60_000).toFixed(2);

  console.log('✅ File uploaded successfully!');
  console.log(
    `   ⏱️ Upload duration: ${uploadDurationSeconds}s (${uploadDurationMinutes} minutes)`,
  );
  console.log('   Receipt:', uploadResult);

  // 9. Verify upload
  console.log('\n🔍 Verifying upload...');
  const files = await service.getFileList(bucket.bucketId);
  const uploadedFile = files.find(
    (f) => f.type === 'file' && f.name === FILE_LOCATION,
  );

  if (uploadedFile) {
    console.log('✅ File verified in bucket!');
    console.log(`   Name: ${uploadedFile.name}`);
    if (uploadedFile.type === 'file') {
      console.log(`   Size: ${uploadedFile.sizeBytes} bytes`);
      console.log(`   Status: ${uploadedFile.status}`);
      console.log(`   File key: ${uploadedFile.fileKey}`);
    }
  } else {
    console.log('⚠️ File not yet visible in bucket (may take a moment to sync)');
  }

  console.log('\n✨ Upload script completed!');
}

// ============================================================================
// RUN SCRIPT pnpm run:scripts scripts/msp/fileUpload/fileUpload.ts
// ============================================================================

uploadFile()
  .then(() => {
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Upload failed:', error);
    process.exit(1);
  });
