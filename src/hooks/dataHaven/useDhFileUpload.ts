import type { FileWithPath } from '@mantine/dropzone';
import type { ReplicationLevel } from '@storagehub-sdk/core';
import { useUploadFile } from '@/hooks/dataHaven/msp/useUploadFile';
import { useFileKey } from '@/hooks/dataHaven/storageHub/useFileKey';
import { useStorageRequest } from '@/hooks/dataHaven/storageHub/useStorageRequest/useStorageRequest';
import type { DappBucket } from '@/services/mspService/types';

type ReturnType = {
  createStorageRequest: () => void;
  uploadFile: () => void;
  isStorageRequestSuccess: boolean;
  isStorageRequestExists: boolean;
  isUploadSuccess: boolean;
  isUploadLoading: boolean;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  isFingerprinting: boolean;
};

type Props = {
  bucket: DappBucket;
  fileLocation: string;
  file: FileWithPath | undefined;
  replicationLevel: ReplicationLevel;
  replicas?: number;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useDhFileUpload({
  bucket,
  fileLocation,
  file,
  replicas,
  replicationLevel,
  onSuccess,
  onError,
}: Props): ReturnType {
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
    onSuccess: () => {
      onSuccess?.();
    },
    onError: (error: Error) => {
      onError?.(error);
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
