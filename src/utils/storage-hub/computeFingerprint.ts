import { FileManager } from '@storagehub-sdk/core';
import type {
  FingerprintWorkerRequest,
  FingerprintWorkerResponse,
} from './fingerprint.worker';

function createOnMessage(params: {
  cleanup: () => void;
  resolve: (value: string) => void;
  reject: (reason: Error) => void;
}) {
  const { cleanup, resolve, reject } = params;

  return (event: MessageEvent<FingerprintWorkerResponse>) => {
    cleanup();

    if (event.data.error) {
      reject(new Error(event.data.error));
      return;
    }

    if (!event.data.fingerprintHex) {
      reject(new Error('Fingerprint hex missing'));
      return;
    }

    resolve(event.data.fingerprintHex);
  };
}

function createOnError(params: {
  cleanup: () => void;
  reject: (reason: Error) => void;
}) {
  const { cleanup, reject } = params;

  return (event: ErrorEvent) => {
    cleanup();
    reject(new Error(event.message || 'Worker error'));
  };
}

/**
 * Executes fingerprinting in the main thread (fallback)
 */
async function runFingerprintInMainThread(file: File): Promise<string> {
  const fileManager = new FileManager({
    size: file.size,
    stream: () => file.stream(),
  });

  const fingerprint = await fileManager.getFingerprint();
  const hex = fingerprint?.toHex();

  if (!hex) {
    throw new Error('Fingerprint failed: Not available');
  }

  return hex;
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

  return await new Promise<string>((resolve, reject) => {
    const cleanup = () => worker.terminate();
    const onMessage = createOnMessage({ cleanup, resolve, reject });
    const onError = createOnError({ cleanup, reject });

    worker.addEventListener('message', onMessage);
    worker.addEventListener('error', onError);
    worker.postMessage({ file } satisfies FingerprintWorkerRequest);
  });
}

/**
 * Main Entry Point
 */
export async function computeFingerprintHex(file: File): Promise<string> {
  const supportsWorkers = typeof Worker !== 'undefined';

  if (!supportsWorkers) {
    return runFingerprintInMainThread(file);
  }

  try {
    return await runFingerprintInWorker(file);
  } catch (err) {
    // If worker fails to start or execute, we can still attempt main thread
    console.warn('Worker failed, falling back to main thread:', err);
    return runFingerprintInMainThread(file);
  }
}
