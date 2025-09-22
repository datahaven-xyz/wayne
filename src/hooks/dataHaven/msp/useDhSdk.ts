import { type QueryKey, useMutation, useQuery } from '@tanstack/react-query';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { mspService } from '@/services/dhSdkService';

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

// ts-unused-exports:disable-next-line
export function useUploadFile() {
  const client = useMspClient();
  return useMutation({
    mutationFn: ({ bucketId, file }: { bucketId: string; file: File }) =>
      mspService.uploadFile(client!, bucketId, file),
  });
}

export function useCreateBucket() {
  const client = useMspClient();
  return useMutation({
    mutationFn: ({ bucketId, file }: { bucketId: string; file: File }) =>
      mspService.uploadFile(client!, bucketId, file),
  });
}
