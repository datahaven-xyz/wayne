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

interface Props {
  bucket: DappBucket;
  fileLocation: string;
  file: FileWithPath | undefined;
  isBackgroundUpload: boolean;
  replicationLevel: ReplicationLevel;
  replicas?: number;
  onMutate?: () => void;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function useDhFileUpload({
  bucket,
  fileLocation,
  file,
  isBackgroundUpload,
  replicas,
  replicationLevel,
  onMutate,
  onSuccess,
  onError,
}: Props) {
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
    exists: isStorageRequestExists,
    fingerprint,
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
      console.log('🚀 ~ useStorageRequest ~ onSuccess:');
      if (!isUploadLoading && !isUploadSuccess && !isUploadError) {
        console.log('🚀 ~ useStorageRequest ~ uploadFile:');
        uploadFile();
      }
    },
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
    fingerprint,
    fileLocation,
    onMutate: () => {
      onMutate?.();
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
      onError?.(error);
      isBackgroundUpload && setUploadError(uploadId, error.message);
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
