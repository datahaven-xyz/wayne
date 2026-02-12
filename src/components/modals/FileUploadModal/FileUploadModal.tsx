import { Group, Text } from '@mantine/core';
import type { FileWithPath } from '@mantine/dropzone';
import { type ContextModalProps, modals } from '@mantine/modals';
import { ReplicationLevel } from '@storagehub-sdk/core';
import { IconUpload } from '@tabler/icons-react';
import { useEffect, useRef, useState } from 'react';
import {
  FileUploadModalContent,
  type FileUploadModalInnerProps,
} from '@/components/modals/FileUploadModal/FileUploadModalContent';
import { useFileList } from '@/hooks/dataHaven/msp/useFileList';
import { useDhFileUpload } from '@/hooks/dataHaven/useDhFileUpload';
import type { DappBucket } from '@/services/mspService/types';
import { useAddPendingFile } from '@/state/pendingFiles/pendingFiles.hooks';

export const fileUploadModalId = 'fileUploadModal';

const getTitle = () => {
  return (
    <Group align="center" gap="sm" mb="xs">
      <IconUpload size={24} />
      <Text fw={700} fz="lg">
        File Upload
      </Text>
    </Group>
  );
};

export const openFileUploadModal = (
  currentPathInBucket: string | undefined,
  bucket: DappBucket,
) => {
  modals.openContextModal({
    modal: fileUploadModalId,
    title: getTitle(),
    size: 'lg',
    radius: 'lg',
    innerProps: {
      currentPathInBucket,
      bucket,
    },
    closeOnClickOutside: false,
    closeButtonProps: {
      display: 'none',
    },
  });
};

export const FileUploadModal = ({
  context,
  id,
  innerProps,
}: ContextModalProps<FileUploadModalInnerProps>) => {
  const [file, setFile] = useState<FileWithPath>();
  const [fileLocation, setFileLocation] = useState<string>('');
  const [replicationLevel, setReplicationLevel] = useState<ReplicationLevel>(
    ReplicationLevel.Custom,
  );
  const [customReplicas, setCustomReplicas] = useState<number>(1);

  const { data: files, refetch } = useFileList(
    innerProps.bucket.bucketId,
    innerProps.currentPathInBucket || undefined,
  );
  const addPendingFile = useAddPendingFile();

  const replicas =
    replicationLevel === ReplicationLevel.Custom ? customReplicas : undefined;

  // Move useDhFileUpload to this level so it persists even when modal content unmounts
  const {
    createStorageRequest,
    uploadFile,
    isLoading,
    isError,
    error,
    isStorageRequestSuccess,
    isStorageRequestExists,
    isFingerprinting,
    isUploadLoading,
  } = useDhFileUpload({
    bucket: innerProps.bucket,
    fileLocation,
    file,
    replicas,
    replicationLevel,
    onSuccess: () => {
      if (file) {
        addPendingFile(file.name);
      }
      context.closeModal(id);
      refetch();
    },
  });

  // Update fileLocation when file changes
  useEffect(() => {
    if (file?.name) {
      setFileLocation(
        innerProps.currentPathInBucket
          ? `${innerProps.currentPathInBucket}/${file.name}`
          : file.name,
      );
    }
  }, [file?.name, innerProps.currentPathInBucket]);

  // Close modal when upload starts for large files
  const hasClosedForBackground = useRef(false);
  useEffect(() => {
    if (isUploadLoading && file && !hasClosedForBackground.current) {
      hasClosedForBackground.current = true;
      addPendingFile(file.name);
      context.closeModal(id);
    }
  }, [isUploadLoading, file, addPendingFile, context, id]);

  return (
    <FileUploadModalContent
      close={() => context.closeModal(id)}
      bucket={innerProps.bucket}
      file={file}
      setFile={setFile}
      fileLocation={fileLocation}
      replicationLevel={replicationLevel}
      setReplicationLevel={setReplicationLevel}
      customReplicas={customReplicas}
      setCustomReplicas={setCustomReplicas}
      files={files}
      createStorageRequest={createStorageRequest}
      uploadFile={uploadFile}
      isLoading={isLoading}
      isError={isError}
      error={error}
      isStorageRequestSuccess={isStorageRequestSuccess}
      isStorageRequestExists={isStorageRequestExists}
      isFingerprinting={isFingerprinting}
      isUploadLoading={isUploadLoading}
    />
  );
};
