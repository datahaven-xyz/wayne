'use client';

import type { FileWithPath } from '@mantine/dropzone';
import { FileManager } from '@storagehub-sdk/core';

interface Props {
  file: FileWithPath | undefined;
}

type Return = {
  name: string | undefined;
  fileManager: FileManager | null;
  fileSize: bigint;
};

export function useFileManager({ file }: Props): Return {
  const fileManager = file
    ? new FileManager({
        size: file.size,
        stream: () => file.stream(),
      })
    : null;

  const fileSize = BigInt(fileManager?.getFileSize() ?? 0);

  return {
    name: file?.name,
    fileManager,
    fileSize,
  };
}
