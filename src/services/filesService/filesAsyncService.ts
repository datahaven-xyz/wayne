import type { HexString } from '@polkadot/util/types';
import {
  type ComputeFileKeyParams,
  computeFileKey,
  computeFingerprint,
} from '@/services/filesService/filesService';
import { runInWorker } from '@/utils/worker';

const FINGERPRINT_URL = new URL('./fingerprint.worker.ts', import.meta.url);

/* Compute fingerprint in worker if supported, otherwise compute in main thread */
export async function getFingerprintAsync(file: File): Promise<HexString> {
  if (typeof Worker === 'undefined') {
    return computeFingerprint(file);
  }

  const worker = new Worker(FINGERPRINT_URL, { type: 'module' });

  return runInWorker<File, HexString>(worker, file).catch((error) => {
    console.error('Failed to compute fingerprint in worker', error);
    return computeFingerprint(file);
  });
}

const FILE_KEY_URL = new URL('./fileKey.worker.ts', import.meta.url);

/* Compute file key in worker if supported, otherwise compute in main thread */
export async function getFileKeyAsync(
  data: ComputeFileKeyParams,
): Promise<HexString> {
  if (typeof Worker === 'undefined') {
    return computeFileKey(data);
  }

  const worker = new Worker(FILE_KEY_URL, { type: 'module' });

  return runInWorker<ComputeFileKeyParams, HexString>(worker, data).catch(
    (error) => {
      console.error('Failed to compute file key in worker', error);
      return computeFileKey(data);
    },
  );
}
