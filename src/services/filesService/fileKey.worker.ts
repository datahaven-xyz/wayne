/// <reference lib="webworker" />
declare const self: DedicatedWorkerGlobalScope;

import type { HexString } from '@polkadot/util/types';
import {
  type ComputeFileKeyParams,
  computeFileKey,
} from '@/services/filesService/filesService';
import type { WorkerResponse } from '@/utils/worker';

self.addEventListener(
  'message',
  async (event: MessageEvent<ComputeFileKeyParams>) => {
    try {
      if (!event.data) {
        throw new Error('ComputeFileKeyParams not available for file key');
      }

      const hex = await computeFileKey(event.data);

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
  },
);
