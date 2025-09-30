import type { FileWithPath } from '@mantine/dropzone';
import { type QueryKey, useMutation, useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { useFileKey } from '@/hooks/dataHaven/storageHub/useFileKey';
import { useFileManager } from '@/hooks/dataHaven/storageHub/useFileManager';
import { mspService } from '@/services/mspService';

const dhSdkQueryKeys = {
  buckets: (): QueryKey => ['buckets'],
  files: (bucketId: string): QueryKey => ['files', bucketId],
} as const;

export function useBucketList() {
  const client = useMspClient();
  return useQuery({
    queryKey: dhSdkQueryKeys.buckets(),
    queryFn: () => mspService.getBucketList(client!),
    enabled: !!client,
  });
}

export function useBucket(id: string) {
  const client = useMspClient();
  return useQuery({
    queryKey: dhSdkQueryKeys.buckets(),
    queryFn: () => mspService.getBucket(client!, id),
    enabled: !!client && !!id,
  });
}

export function useFileList(bucketId: string, path?: string) {
  const client = useMspClient();
  return useQuery({
    queryKey: dhSdkQueryKeys.files(bucketId),
    queryFn: () => mspService.getFileList(client!, bucketId, path),
    enabled: !!client && !!bucketId,
  });
}

export function useUploadFile({
  file,
  bucketId,
  fileLocation,
  onSuccess,
  onError,
}: {
  file: FileWithPath | undefined;
  bucketId: string;
  fileLocation: string;
  onSuccess?: () => void;
  onError?: () => void;
}) {
  const client = useMspClient();
  const { address } = useWallet();
  const { fileManager } = useFileManager({ file });
  const { fileKey } = useFileKey({ file, bucketId, fileLocation });
  const isDisabled = !client || !address || !fileManager || !fileKey;

  const { mutate, data, isPending, isSuccess, isError, ...rest } = useMutation({
    mutationFn: async () => {
      if (!client) throw new Error('MSP client not ready');
      if (!address) throw new Error('Address not ready');
      if (!fileManager) throw new Error('File manager not ready');
      if (!fileKey) throw new Error('File key not ready');

      return mspService.uploadFile({
        client: client!,
        bucketId,
        fileKey,
        fileManager: fileManager!,
        address: address!,
        fileLocation,
      });
    },
  });

  useEffect(() => {
    if (isSuccess) {
      onSuccess?.();
    }
  }, [isSuccess, onSuccess]);

  useEffect(() => {
    if (isError) {
      onError?.();
    }
  }, [onError, isError]);

  return {
    data,
    uploadFile: mutate,
    isLoading: isPending,
    isError,
    isSuccess,
    isDisabled,
    ...rest,
  };
}

export function useMspHealth() {
  const client = useMspClient();
  return useQuery({
    queryKey: ['mspHealth', client?.config.baseUrl],
    queryFn: () => mspService.getHealth(client!),
    enabled: !!client,
  });
}
