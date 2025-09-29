'use client';

import type { FileWithPath } from '@mantine/dropzone';
import type { H256 } from '@polkadot/types/interfaces';
import { FileManager } from '@storagehub-sdk/core';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

interface Props {
  file: FileWithPath | undefined;
}

type Return = {
  name: string | undefined;
  fileManager: FileManager | null;
  fingerprint: H256 | undefined;
  fileSize: bigint;
  isError: boolean;
  error: Error | null;
};

export function useFileManager({ file }: Props): Return {
  const fileManager = useMemo(() => {
    return file
      ? new FileManager({
          size: file.size,
          stream: () => file.stream(),
        })
      : null;
  }, [file]);

  const {
    data: fingerprint,
    isError,
    error,
  } = useQuery({
    queryKey: ['fingerprint', file?.path],
    queryFn: async () => await fileManager?.getFingerprint(),
    enabled: !!fileManager,
  });

  const fileSize = BigInt(fileManager?.getFileSize() ?? 0);

  return {
    name: file?.name,
    fileManager,
    fingerprint,
    fileSize,
    isError,
    error,
  };
}
