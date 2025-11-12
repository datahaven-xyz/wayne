import { Group, Stack, TextInput } from '@mantine/core';
import type { FileWithPath } from '@mantine/dropzone';
import { type JSX, useEffect, useState } from 'react';
import { ActionCallButton } from '@/components/ActionCallButton';
import { ErrorText } from '@/components/ErrorText';
import { FileDropZone } from '@/components/FileDropZone';
import { TransparentButton } from '@/components/TransparentButton';
import { useFileList } from '@/hooks/dataHaven/msp/useFileList';
import { useDhFileUpload } from '@/hooks/dataHaven/useDhFileUpload';
import type { DappBucket } from '@/services/mspService/types';
import { useAddPendingFile } from '@/state/pendingFiles/pendingFiles.hooks';
import classes from './FileUploadModalContent.module.css';

export interface FileUploadModalContentProps {
  close: () => void;
  currentPathInBucket: string;
  bucket: DappBucket;
}

export function FileUploadModalContent({
  currentPathInBucket,
  bucket,
  close,
}: FileUploadModalContentProps): JSX.Element {
  const [file, setFile] = useState<FileWithPath>();
  const [fileLocation, setFileLocation] = useState<string>('');
  const { refetch } = useFileList(bucket.bucketId);
  const addPendingFile = useAddPendingFile();

  const {
    createStorageRequest,
    uploadFile,
    isLoading,
    isError,
    error,
    isStorageRequestSuccess,
    isStorageRequestExists,
  } = useDhFileUpload({
    bucket,
    fileLocation,
    file,
    onSuccess: () => {
      file && addPendingFile(file.name);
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
        data-testid={'file-upload-button'}
        setFile={setFile}
        radius={'lg'}
        title="Upload Assets"
        description="Your bucket is ready. Add files to get started."
      />
      <TextInput label="File Location" value={fileLocation} disabled />
      <Group
        className={classes.ButtonsContainer}
        justify="space-between"
        mt="md"
      >
        <TransparentButton onClick={close}>cancel</TransparentButton>
        <ActionCallButton
          disabled={!file}
          isLoading={isLoading}
          onClick={() =>
            isStorageRequestSuccess || isStorageRequestExists
              ? uploadFile()
              : createStorageRequest()
          }
        >
          {isStorageRequestSuccess ? 'Upload File' : 'Create Storage Request'}
        </ActionCallButton>
      </Group>

      {isError && <ErrorText>{error?.message}</ErrorText>}
    </Stack>
  );
}
