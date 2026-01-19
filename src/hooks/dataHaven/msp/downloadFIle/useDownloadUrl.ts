'use client';

import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { mspService } from '@/services/mspService';
import type { DappFile } from '@/services/mspService/types';

export function useDownloadUrl(file: DappFile) {
  const client = useMspClient();

  return mspService.getDownloadUrl(client!, file.fileKey);
}
