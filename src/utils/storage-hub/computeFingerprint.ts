import type { HexString } from '@polkadot/util/types';
import { getFingerprint } from '@/services/fileService';
import type {
  FingerprintWorkerRequest,
  FingerprintWorkerResponse,
} from './fingerprint.worker';

/**
 * Main Entry Point
 */
export async function computeFingerprintHex(file: File): Promise<string> {
  const supportsWorkers = typeof Worker !== 'undefined';

  if (!supportsWorkers) {
    return getFingerprint(file);
  }

  try {
    return await runFingerprintInWorker(file);
  } catch (err) {
    // If worker fails to start or execute, we can still attempt main thread
    console.warn('Worker failed, falling back to main thread:', err);

    return getFingerprint(file);
  }
}

/**
 * Handles the communication with the Worker
 */
async function runFingerprintInWorker(file: File): Promise<string> {
  const worker = new Worker(
    new URL('./fingerprint.worker.ts', import.meta.url),
    {
      type: 'module',
    },
  );

  return new Promise<HexString>((resolve, reject) => {
    worker.addEventListener(
      'message',
      (event: MessageEvent<FingerprintWorkerResponse>) => {
        if (event.data.success) {
          resolve(event.data.hex);
        } else {
          reject(event.data.error);
        }

        worker.terminate();
      },
    );
    worker.addEventListener('error', (event: ErrorEvent) => {
      reject(new Error(event.message || 'Worker error'));
      worker.terminate();
    });

    worker.postMessage({ file } satisfies FingerprintWorkerRequest);
  });
}
