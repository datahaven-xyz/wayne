import { Group, Stack, TextInput } from '@mantine/core';
import type { FileWithPath } from '@mantine/dropzone';
import type { Bucket } from '@storagehub-sdk/msp-client';
import { type JSX, useEffect, useState } from 'react';
import { ActionCallButton } from '@/components/ActionCallButton';
import { ErrorText } from '@/components/ErrorText';
import { FileDropZone } from '@/components/FileDropZone';
import { TransparentButton } from '@/components/TransparentButton';
import { useFileList } from '@/hooks/dataHaven/msp/useDhSdk';
import { useDhFileUpload } from '@/hooks/dataHaven/useDhFileUpload';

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
  const { refetch } = useFileList(bucket.bucketId);

  const {
    createStorageRequest,
    uploadFile,
    isLoading,
    isError,
    error,
    isStorageRequestSuccess,
  } = useDhFileUpload({
    bucket,
    fileLocation,
    file,
    onSuccess: () => {
      close();
      refetch();
    },
  });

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
          onClick={() =>
            isStorageRequestSuccess ? uploadFile() : createStorageRequest()
          }
        >
          {isStorageRequestSuccess ? 'Upload File' : 'Create Storage Request'}
        </ActionCallButton>
      </Group>

      {isError && <ErrorText>{error?.message}</ErrorText>}
    </Stack>
  );
}
