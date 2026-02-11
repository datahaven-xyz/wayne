/// <reference lib="webworker" />
declare const self: DedicatedWorkerGlobalScope;

import type { HexString } from '@polkadot/util/types';
import { computeFingerprint } from '@/services/filesService/filesService';
import type { WorkerResponse } from '@/utils/worker';

self.addEventListener('message', async (event: MessageEvent<File>) => {
  try {
    if (!event.data) {
      throw new Error('File not available for fingerprint');
    }

    const hex = await computeFingerprint(event.data);

    self.postMessage({
      success: true,
      result: hex,
    } satisfies WorkerResponse<HexString>);
  } catch (error) {
    self.postMessage({
      success: false,
      error: error as Error,
    } satisfies WorkerResponse<HexString>);
  }
});
