import { Stack, Text } from '@mantine/core';
import type { FileWithPath } from '@mantine/dropzone';
import type { Bucket } from '@storagehub-sdk/msp-client';
import { type JSX, useState } from 'react';
import type { Address } from 'viem';
import { FileDropZone } from '@/components/FileDropZone';
import { useStorageRequest } from '@/hooks/dataHaven/storageHub/useStorageRequest/useStorageRequest';

export interface FileUploadModalContentProps {
  close: () => void;
  path: string;
  bucket: Bucket;
}

export function FileUploadModalContent({
  path,
  bucket,
  close,
}: FileUploadModalContentProps): JSX.Element {
  const [file, setFile] = useState<FileWithPath>();
  const { createStorageRequest } = useStorageRequest({
    bucketId: bucket.bucketId as Address,
    path: path,
    fileWithPath: file,
  });

  return (
    <Stack>
      <Text>File Upload Modal</Text>
      <FileDropZone
        selectedFile={file}
        setFile={setFile}
        radius={'lg'}
        title="Upload Assets"
        description="Your bucket is ready. Add files to get started."
      />
    </Stack>
  );
}
