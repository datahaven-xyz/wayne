/// <reference lib="webworker" />
import { FileManager } from '@storagehub-sdk/core';

export interface FingerprintWorkerRequest {
  file: File;
}

export interface FingerprintWorkerResponse {
  fingerprintHex?: string;
  error?: string;
}

self.addEventListener(
  'message',
  async (event: MessageEvent<FingerprintWorkerRequest>) => {
    const file = event.data.file;

    try {
      if (!file) {
        throw new Error('File not available for fingerprint');
      }

      const fileManager = new FileManager({
        size: file.size,
        stream: () => file.stream(),
      });
      const fingerprint = await fileManager.getFingerprint();
      const fingerprintHex = fingerprint?.toHex();

      if (!fingerprintHex) {
        throw new Error('Fingerprint not available');
      }

      (self as DedicatedWorkerGlobalScope).postMessage({
        fingerprintHex,
      } satisfies FingerprintWorkerResponse);
    } catch (error) {
      (self as DedicatedWorkerGlobalScope).postMessage({
        error: error instanceof Error ? error.message : 'Fingerprint failed',
      } satisfies FingerprintWorkerResponse);
    }
  },
);
