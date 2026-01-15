import { FileManager } from '@storagehub-sdk/core';
import type {
  FingerprintWorkerRequest,
  FingerprintWorkerResponse,
} from './fingerprint.worker';

function buildFingerprintWorker(): Worker | null {
  if (typeof Worker === 'undefined') {
    return null;
  }

  return new Worker(new URL('./fingerprint.worker.ts', import.meta.url), {
    type: 'module',
  });
}

function createFingerprintError(message: string): Error {
  return new Error(message || 'Fingerprint failed');
}

export async function computeFingerprintHex(file: File): Promise<string> {
  const worker = buildFingerprintWorker();

  if (!worker) {
    const fileManager = new FileManager({
      size: file.size,
      stream: () => file.stream(),
    });
    const fingerprint = await fileManager.getFingerprint();
    const fingerprintHex = fingerprint?.toHex();

    if (!fingerprintHex) {
      throw createFingerprintError('Fingerprint not available');
    }

    return fingerprintHex;
  }

  return await new Promise<string>((resolve, reject) => {
    const cleanup = () => {
      worker.removeEventListener('message', handleMessage);
      worker.removeEventListener('error', handleError);
      worker.terminate();
    };

    const handleMessage = (event: MessageEvent<FingerprintWorkerResponse>) => {
      cleanup();

      if (event.data.error) {
        reject(createFingerprintError(event.data.error));
        return;
      }

      if (!event.data.fingerprintHex) {
        reject(createFingerprintError('Fingerprint not available'));
        return;
      }

      resolve(event.data.fingerprintHex);
    };

    const handleError = (event: ErrorEvent) => {
      cleanup();
      reject(
        createFingerprintError(
          event.error instanceof Error ? event.error.message : event.message,
        ),
      );
    };

    worker.addEventListener('message', handleMessage);
    worker.addEventListener('error', handleError);
    worker.postMessage({ file } satisfies FingerprintWorkerRequest);
  });
}
