'use client';

import { FileManager } from '@storagehub-sdk/core';

interface Props {
  path: string;
  size: number;
}

export function useFileManager({ path, size }: Props) {
  const fileManager = new FileManager({
    size,
    stream: () => new ReadableStream(),
  });

  return {
    fileManager,
  };
}
