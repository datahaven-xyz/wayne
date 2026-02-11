/// <reference lib="webworker" />
declare const self: DedicatedWorkerGlobalScope;

import type { HexString } from '@polkadot/util/types';
import { getFingerprint } from '@/services/fileService';

export interface FingerprintWorkerRequest {
  file: File;
}

export type FingerprintWorkerResponse =
  | { success: true; hex: HexString }
  | { success: false; error: Error };

self.addEventListener(
  'message',
  async (event: MessageEvent<FingerprintWorkerRequest>) => {
    const file = event.data.file;

    try {
      if (!file) {
        throw new Error('File not available for fingerprint');
      }

      const hex = await getFingerprint(file);

      self.postMessage({
        success: true,
        hex,
      } satisfies FingerprintWorkerResponse);
    } catch (error) {
      self.postMessage({
        success: false,
        error: error as Error,
      } satisfies FingerprintWorkerResponse);
    }
  },
);
