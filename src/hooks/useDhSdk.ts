import { type QueryKey, useMutation, useQuery } from '@tanstack/react-query';
import * as dhSdkService from '@/services/dhSdkService';

// ts-unused-exports:disable-next-line
export const dhSdkQueryKeys = {
  buckets: (): QueryKey => ['buckets'],
  files: (bucketId: string): QueryKey => ['files', bucketId],
} as const;

export function useBucketList() {
  return useQuery({
    queryKey: dhSdkQueryKeys.buckets(),
    queryFn: dhSdkService.getBucketList,
  });
}

export function useBucket(id: string) {
  return useQuery({
    queryKey: dhSdkQueryKeys.buckets(),
    queryFn: () => dhSdkService.getBucket(id),
  });
}

// ts-unused-exports:disable-next-line
export function useFileList(bucketId: string, path?: string) {
  return useQuery({
    queryKey: dhSdkQueryKeys.files(bucketId),
    queryFn: () => dhSdkService.getFileList(bucketId, path),
    enabled: !!bucketId,
  });
}

// ts-unused-exports:disable-next-line
export function useUploadFile() {
  return useMutation({
    mutationFn: ({ bucketId, file }: { bucketId: string; file: File }) =>
      dhSdkService.uploadFile(bucketId, file),
  });
}
