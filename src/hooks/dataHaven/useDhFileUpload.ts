import type { FileWithPath } from '@mantine/dropzone';
import type { ReplicationLevel } from '@storagehub-sdk/core';
import { useUploadFile } from '@/hooks/dataHaven/msp/useUploadFile';
import { useStorageRequestContract } from '@/hooks/dataHaven/storageHub/useStorageRequest/useStorageRequestContract';
import type { DappBucket } from '@/services/mspService/types';

type ReturnType = {
  createStorageRequest: () => void;
  uploadFile: () => void;
  isStorageRequestSuccess: boolean;
  isStorageRequestExists: boolean;
  isUploadSuccess: boolean;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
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
  const {
    uploadFile,
    isSuccess: isUploadSuccess,
    isLoading: isUploadLoading,
    isError: isUploadError,
    error: uploadError,
  } = useUploadFile({
    bucketId: bucket.bucketId,
    fileLocation,
    file: file,
    onSuccess: () => {
      onSuccess?.();
    },
    onError: (error: Error) => {
      onError?.(error);
    },
  });

  // const {
  //   exists: isStorageRequestExists,
  //   createStorageRequest,
  //   isSuccess: isStorageRequestSuccess,
  //   isLoading: isStorageRequestLoading,
  //   isError: isStorageRequestError,
  //   error: storageRequestError,
  // } = useStorageRequest({
  //   bucketId: bucket.bucketId,
  //   fileLocation,
  //   file: file,
  //   replicas,
  //   replicationLevel,
  //   onSuccess: () => {
  //     if (!isUploadLoading && !isUploadSuccess && !isUploadError) {
  //       uploadFile();
  //     }
  //   },
  // });

  const {
    exists: isStorageRequestExists,
    createStorageRequest,
    isSuccess: isStorageRequestSuccess,
    isLoading: isStorageRequestLoading,
    isError: isStorageRequestError,
    error: storageRequestError,
  } = useStorageRequestContract({
    bucketId: bucket.bucketId,
    fileLocation,
    file: file,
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
    isLoading,
    isError,
    error,
  };
}
