import { Group, Stack } from '@mantine/core';
import type { FileWithPath } from '@mantine/dropzone';
import type { Bucket } from '@storagehub-sdk/msp-client';
import { type JSX, useState } from 'react';
import type { Address } from 'viem';
import { ActionCallButton } from '@/components/ActionCallButton';
import { FileDropZone } from '@/components/FileDropZone';
import { TransparentButton } from '@/components/TransparentButton';
import { useStorageRequest } from '@/hooks/dataHaven/storageHub/useStorageRequest/useStorageRequest';

export interface FileUploadModalContentProps {
  close: () => void;
  currentPathInBucket: string;
  bucket: Bucket;
}

export function FileUploadModalContent({
  currentPathInBucket: path,
  bucket,
  close,
}: FileUploadModalContentProps): JSX.Element {
  const [file, setFile] = useState<FileWithPath>();
  const { createStorageRequest } = useStorageRequest({
    bucketId: bucket.bucketId as Address,
    pathToUpload: path,
    fileWithPath: file,
  });

  return (
    <Stack gap="lg">
      <FileDropZone
        selectedFile={file}
        setFile={setFile}
        radius={'lg'}
        title="Upload Assets"
        description="Your bucket is ready. Add files to get started."
      />
      <Group justify="end" mt="md">
        <TransparentButton onClick={close}>cancel</TransparentButton>
        <ActionCallButton
        // isLoading={isLoading}
        // disabled={isCreateDisabled}
        // onClick={() =>
        //   createBucket({
        //     bucketName,
        //     valuePropId: '',
        //     isPrivate: visibility === 'private',
        //   })
        // }
        >
          Create Storage Request
        </ActionCallButton>
      </Group>
    </Stack>
  );
}
