'use client';

import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import type { DappFile } from '@/services/mspService/types';

export function useDownloadUrl(file: DappFile) {
  const service = useMspClient();

  return service!.getDownloadUrl(file.fileKey);
}
