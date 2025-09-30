import { Group, Stack, Text, TextInput } from '@mantine/core';
import type { FileWithPath } from '@mantine/dropzone';
import type { Bucket } from '@storagehub-sdk/msp-client';
import { type JSX, useEffect, useState } from 'react';
import type { Address } from 'viem';
import { ActionCallButton } from '@/components/ActionCallButton';
import { FileDropZone } from '@/components/FileDropZone';
import { TransparentButton } from '@/components/TransparentButton';
import { useUploadFile } from '@/hooks/dataHaven/msp/useUploadFile';
import { useStorageRequest } from '@/hooks/dataHaven/storageHub/useStorageRequest/useStorageRequest';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';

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
  const [fileLocation, setFileLocation] = useState<string>('');
  const { successNotification, errorNotification } = useMspNotifications();

  // STUPID HACK .....
  const bucketIdWith0x = bucket.bucketId.startsWith('0x')
    ? bucket.bucketId
    : (`0x${bucket.bucketId}` as Address);

  const {
    createStorageRequest,
    isLoading: isStorageRequestLoading,
    isError: isStorageRequestError,
    error: storageRequestError,
    isSuccess,
  } = useStorageRequest({
    bucketId: bucketIdWith0x as Address,
    fileLocation,
    file: file,
    onSuccess: () => {
      // uploadFile();
    },
  });

  const {
    uploadFile,
    isLoading: isUploadLoading,
    isError: isUploadError,
    error: uploadError,
  } = useUploadFile({
    bucketId: bucketIdWith0x as Address,
    fileLocation,
    file: file,
    onSuccess: () => {
      successNotification({
        action: MSP_ACTIONS.UPLOAD_FILE,
        message: 'File uploaded successfully',
      });
      close();
    },
    onError: (error: Error) => {
      errorNotification({
        action: MSP_ACTIONS.UPLOAD_FILE,
        message: error.message,
      });
    },
  });

  const isLoading = isStorageRequestLoading || isUploadLoading;
  const isError = isStorageRequestError || isUploadError;
  const error = storageRequestError || uploadError;

  useEffect(() => {
    if (file?.name) {
      setFileLocation(
        currentPathInBucket
          ? `${currentPathInBucket}/${file?.name}`
          : file.name,
      );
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
        description="The location of the file in the bucket (e.g. /example/file.txt)"
        placeholder="/example/file.txt"
        value={fileLocation}
        onChange={(e) => setFileLocation(e.currentTarget.value)}
        labelProps={{ fw: 'bold', mb: 'xs' }}
      />
      <Group justify="end" mt="md">
        <TransparentButton onClick={close}>cancel</TransparentButton>
        <ActionCallButton
          isLoading={isLoading}
          onClick={() => (isSuccess ? uploadFile() : createStorageRequest())}
        >
          {isSuccess ? 'Upload File' : 'Create Storage Request'}
        </ActionCallButton>
      </Group>

      {isError && <Text c="red">{error?.message}</Text>}
    </Stack>
  );
}
