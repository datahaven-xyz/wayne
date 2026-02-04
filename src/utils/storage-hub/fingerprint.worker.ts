/// <reference lib="webworker" />
declare const self: DedicatedWorkerGlobalScope;

import { FileManager } from '@storagehub-sdk/core';

export interface FingerprintWorkerRequest {
  file: File;
}

export type FingerprintWorkerResponse =
  | { fingerprintHex: string }
  | { error: string };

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

      self.postMessage({
        fingerprintHex,
      } satisfies FingerprintWorkerResponse);
    } catch (error) {
      self.postMessage({
        error: error instanceof Error ? error.message : 'Fingerprint failed',
      } satisfies FingerprintWorkerResponse);
    }
  },
);
