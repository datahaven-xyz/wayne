import { Group, Stack, Text, TextInput } from '@mantine/core';
import type { FileWithPath } from '@mantine/dropzone';
import type { Bucket } from '@storagehub-sdk/msp-client';
import { type JSX, useEffect, useState } from 'react';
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
  currentPathInBucket,
  bucket,
  close,
}: FileUploadModalContentProps): JSX.Element {
  const [file, setFile] = useState<FileWithPath>();
  const [fileLocation, setFileLocation] = useState<string>(
    `${currentPathInBucket ?? ''}/`,
  );
  const { createStorageRequest, isLoading, isDisabled, isError, error } =
    useStorageRequest({
      bucketId: bucket.bucketId as Address,
      fileLocation,
      file: file,
    });

  useEffect(() => {
    if (file?.name) {
      setFileLocation(`${currentPathInBucket ?? ''}/${file?.name}`);
    }
  }, [file?.name, currentPathInBucket]);

  return (
    <Stack gap="lg">
      <FileDropZone
        selectedFile={file}
        setFile={setFile}
        radius={'lg'}
        title="Upload Assets"
        description="Your bucket is ready. Add files to get started."
      />
      <TextInput
        label="File Location"
        description="The location of the file in the bucke"
        placeholder="/example/file.txt"
        value={fileLocation}
        onChange={(e) => setFileLocation(e.currentTarget.value)}
        labelProps={{ fw: 'bold', mb: 'xs' }}
      />
      <Group justify="end" mt="md">
        <TransparentButton onClick={close}>cancel</TransparentButton>
        <ActionCallButton
          isLoading={isLoading}
          disabled={isDisabled}
          onClick={() => createStorageRequest()}
        >
          Create Storage Request
        </ActionCallButton>
      </Group>

      {isError && <Text c="red">{error?.message}</Text>}
    </Stack>
  );
}
