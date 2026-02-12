import type { FileWithPath } from '@mantine/dropzone';
import type { ReplicationLevel } from '@storagehub-sdk/core';
import { useId } from 'react';
import { useUploadFile } from '@/hooks/dataHaven/msp/useUploadFile';
import { useFileKey } from '@/hooks/dataHaven/storageHub/useFileKey';
import { useStorageRequest } from '@/hooks/dataHaven/storageHub/useStorageRequest/useStorageRequest';
import type { DappBucket } from '@/services/mspService/types';
import {
  useAddUpload,
  useSetUploadComplete,
  useSetUploadError,
} from '@/state/fileUploads/fileUploads.hooks';

const BACKGROUND_UPLOAD_THRESHOLD = 5 * 1024 * 1024; // 5 MB

interface Props {
  bucket: DappBucket;
  fileLocation: string;
  file: FileWithPath | undefined;
  replicationLevel: ReplicationLevel;
  replicas?: number;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function useDhFileUpload({
  bucket,
  fileLocation,
  file,
  replicas,
  replicationLevel,
  onSuccess,
  onError,
}: Props) {
  const isBackgroundUpload = (file?.size ?? 0) > BACKGROUND_UPLOAD_THRESHOLD;

  const uploadId = useId();
  const addUpload = useAddUpload();
  const setComplete = useSetUploadComplete();
  const setUploadError = useSetUploadError();

  const { fileKey } = useFileKey({
    file,
    bucketId: bucket.bucketId,
    fileLocation,
  });

  const {
    uploadFile,
    isSuccess: isUploadSuccess,
    isLoading: isUploadLoading,
    isError: isUploadError,
    error: uploadError,
  } = useUploadFile({
    bucketId: bucket.bucketId,
    file,
    fileKey,
    fileLocation,
    onMutate: () => {
      isBackgroundUpload &&
        addUpload({
          id: uploadId,
          fileName: file?.name ?? '',
          fileSize: file?.size ?? 0,
        });
    },
    onSuccess: () => {
      onSuccess?.();
      isBackgroundUpload && setComplete(uploadId);
    },
    onError: (error: Error) => {
      console.error('useDhFileUpload onError', error);
      onError?.(error);
      isBackgroundUpload && setUploadError(uploadId, error.message);
    },
  });

  const {
    exists: isStorageRequestExists,
    createStorageRequest,
    isSuccess: isStorageRequestSuccess,
    isLoading: isStorageRequestLoading,
    isError: isStorageRequestError,
    error: storageRequestError,
    isFingerprinting,
  } = useStorageRequest({
    bucketId: bucket.bucketId,
    file,
    fileKey,
    fileLocation,
    replicas,
    replicationLevel,
    onSuccess: () => {
      if (!isUploadLoading && !isUploadSuccess && !isUploadError) {
        uploadFile();
      }
    },
  });

  const isLoading = isStorageRequestLoading || isUploadLoading;
  const isError = isStorageRequestError || isUploadError;
  const error = storageRequestError || uploadError;

  return {
    createStorageRequest,
    uploadFile,
    isStorageRequestSuccess,
    isStorageRequestExists: isStorageRequestExists ?? false,
    isUploadSuccess,
    isUploadLoading,
    isLoading,
    isError,
    error,
    isFingerprinting,
  };
}
