import { Group, Progress, Select, Stack, Text, TextInput } from '@mantine/core';
import type { FileWithPath } from '@mantine/dropzone';
import { ReplicationLevel } from '@storagehub-sdk/core';
import { type JSX, useEffect, useMemo, useRef, useState } from 'react';
import { ActionCallButton } from '@/components/ActionCallButton';
import { ErrorText } from '@/components/ErrorText';
import { FileDropZone } from '@/components/FileDropZone';
import { TokenAmount } from '@/components/TokenAmount';
import { TransparentButton } from '@/components/TransparentButton';
import { useBspCount } from '@/hooks/chain/substrate/useBspCount';
import { useFileList } from '@/hooks/dataHaven/msp/useFileList';
import {
  MAX_INLINE_FILE_KEY_SIZE,
  useFileKey,
} from '@/hooks/dataHaven/storageHub/useFileKey';
import { useDhFileUpload } from '@/hooks/dataHaven/useDhFileUpload';
import { useFileUploadCost } from '@/hooks/dataHaven/useFileUploadCost';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import type { DappBucket } from '@/services/mspService/types';
import { isFile } from '@/services/mspService/types';
import { useAddUpload } from '@/state/fileUploads/fileUploads.hooks';
import { useAddPendingFile } from '@/state/pendingFiles/pendingFiles.hooks';
import classes from '@/styles/common.module.css';
import { isDefined, isNotDefined } from '@/utils/common';
import { mapErrorMessage } from '@/utils/errorMessage';
import { formatFileSize } from '@/utils/fileSize/fileSize';

const REPLICATION_OPTIONS = [
  { value: ReplicationLevel.Basic, label: 'Basic (3 replicas)', replicas: 3 },
  {
    value: ReplicationLevel.Standard,
    label: 'Standard (5 replicas)',
  },
  {
    value: ReplicationLevel.HighSecurity,
    label: 'High (10 replicas)',
  },
  {
    value: ReplicationLevel.SuperHighSecurity,
    label: 'Super High (15 replicas)',
  },
  {
    value: ReplicationLevel.UltraHighSecurity,
    label: 'Ultra High (20 replicas)',
  },
  { value: ReplicationLevel.Custom, label: 'Custom' },
];

const MIN_REPLICAS = 1;
const DEFAULT_MAX_REPLICAS = 2; // TODO: change to the actual max replicas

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
  const [replicationLevel, setReplicationLevel] = useState<ReplicationLevel>(
    ReplicationLevel.Custom,
  );
  const [customReplicas, setCustomReplicas] = useState<number>(1);
  const { data: files, refetch } = useFileList(
    bucket.bucketId,
    currentPathInBucket || undefined,
  );
  const addPendingFile = useAddPendingFile();
  const addUpload = useAddUpload();
  const { errorNotification } = useMspNotifications();
  const replicas =
    replicationLevel === ReplicationLevel.Custom ? customReplicas : undefined;
  const fileSizeBytes = file?.size ?? 0;
  const shouldComputeFileKey =
    fileSizeBytes > 0 && fileSizeBytes <= MAX_INLINE_FILE_KEY_SIZE;
  const { fileKey } = useFileKey({
    file,
    bucketId: bucket.bucketId,
    fileLocation,
    enabled: shouldComputeFileKey,
  });

  const { costs: uploadCosts, isLoading: isCostsLoading } = useFileUploadCost(
    file?.size,
  );

  const bspCount = useBspCount();
  const maxReplicas = bspCount.data || DEFAULT_MAX_REPLICAS;

  const hasDuplicateFile = useMemo(() => {
    if (!fileKey) return false;
    return Boolean(
      files?.some(
        (item) =>
          isFile(item) && item.fileKey.toLowerCase() === fileKey.toLowerCase(),
      ),
    );
  }, [files, fileKey]);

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
    isBackgroundUpload,
    uploadId,
  } = useDhFileUpload({
    bucket,
    fileLocation,
    file,
    replicas,
    replicationLevel: replicationLevel,
    onSuccess: () => {
      file && addPendingFile(file.name);
      close();
      refetch();
    },
  });

  useEffect(() => {
    if (hasDuplicateFile && file?.name) {
      errorNotification({
        action: MSP_ACTIONS.fileUpload,
        message: 'File already exists at this location.',
      });
    }
  }, [errorNotification, file?.name, hasDuplicateFile]);

  useEffect(() => {
    if (file?.name) {
      setFileLocation(
        currentPathInBucket
          ? `${currentPathInBucket}/${file?.name}`
          : file.name,
      );
    }
  }, [file?.name, currentPathInBucket]);

  const hasClosedForBackground = useRef(false);

  useEffect(() => {
    if (
      isBackgroundUpload &&
      isUploadLoading &&
      file &&
      !hasClosedForBackground.current
    ) {
      hasClosedForBackground.current = true;
      addUpload({
        id: uploadId,
        fileName: file.name,
        fileSize: file.size,
      });
      addPendingFile(file.name);
      close();
    }
  }, [
    isBackgroundUpload,
    isUploadLoading,
    file,
    uploadId,
    addUpload,
    addPendingFile,
    close,
  ]);

  const isUploading = isUploadLoading && !isFingerprinting;
  const isBusy = isLoading || isCostsLoading;

  return (
    <Stack gap="lg">
      <FileDropZone
        selectedFile={file}
        data-testid={'file-upload-button'}
        setFile={setFile}
        radius={'lg'}
        description="Your bucket is ready. Add files to get started."
      />
      <Select
        disabled
        label="Replication Level"
        data={REPLICATION_OPTIONS.map((option) => ({
          value: option.value.toString(),
          label: option.label,
        }))}
        value={replicationLevel.toString()}
        onChange={(value) => {
          if (value) {
            setReplicationLevel(Number(value) as ReplicationLevel);
          }
        }}
      />
      {replicationLevel === ReplicationLevel.Custom && (
        <Select
          label="Number of Replicas"
          value={String(customReplicas)}
          onChange={(value) => {
            if (value) {
              setCustomReplicas(Number(value));
            }
          }}
          data={Array.from(
            { length: maxReplicas - MIN_REPLICAS + 1 },
            (_, i) => {
              const num = MIN_REPLICAS + i;
              return { value: String(num), label: String(num) };
            },
          )}
          description={`Select a number between ${MIN_REPLICAS} and ${maxReplicas}`}
        />
      )}
      <TextInput label="File Location" value={fileLocation} disabled />

      <Stack
        gap={4}
        style={{
          visibility:
            isFingerprinting || (isUploading && !isBackgroundUpload)
              ? 'visible'
              : 'hidden',
        }}
      >
        <Text size="sm">
          {isFingerprinting ? 'Computing fingerprint...' : 'Uploading file...'}
        </Text>
        <Progress value={100} animated striped size="md" />
      </Stack>

      <Stack gap={6}>
        <Group justify="space-between" gap="xs" wrap="nowrap">
          <Text fw={600} size="sm">
            File Size
          </Text>
          <Text size="sm" ff="monospace">
            {isDefined(file) ? formatFileSize(file.size) : '—'}
          </Text>
        </Group>

        <Group justify="space-between" gap="xs" wrap="nowrap">
          <Text fw={600} size="sm">
            Storage Cost (1 day)
          </Text>
          <TokenAmount
            size="sm"
            amount={uploadCosts?.cost1d ?? 0}
            maxDecimals={8}
            isLoading={isNotDefined(uploadCosts) && isDefined(file)}
            showLoaderBeforeMount
          />
        </Group>
        <Group justify="space-between" gap="xs" wrap="nowrap">
          <Text fw={600} size="sm">
            Storage Cost (30 days)
          </Text>
          <TokenAmount
            size="sm"
            amount={uploadCosts?.cost30d ?? 0}
            maxDecimals={8}
            isLoading={isNotDefined(uploadCosts) && isDefined(file)}
            showLoaderBeforeMount
          />
        </Group>
      </Stack>
      <ErrorText
        ta="center"
        style={{
          visibility: hasDuplicateFile || isError ? 'visible' : 'hidden',
        }}
      >
        {hasDuplicateFile
          ? 'File already exists at this location.'
          : mapErrorMessage(error?.message) || '\u00A0'}
      </ErrorText>

      <Group className={classes.ModalButtonsContainer} justify="space-between">
        <TransparentButton onClick={close} disabled={isBusy}>
          cancel
        </TransparentButton>
        <ActionCallButton
          disabled={!file || file.size === 0 || hasDuplicateFile}
          isLoading={isBusy}
          onClick={() => {
            if (hasDuplicateFile) {
              errorNotification({
                action: MSP_ACTIONS.fileUpload,
                message: 'File already exists at this location.',
              });
              return;
            }

            return isStorageRequestSuccess || isStorageRequestExists
              ? uploadFile()
              : createStorageRequest();
          }}
        >
          {isStorageRequestSuccess ? 'Upload File' : 'Create Storage Request'}
        </ActionCallButton>
      </Group>
    </Stack>
  );
}
