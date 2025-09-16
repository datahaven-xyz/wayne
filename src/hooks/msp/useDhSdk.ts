import { type QueryKey, useMutation, useQuery } from '@tanstack/react-query';
import { mspService } from '@/services/dhSdkService';

const dhSdkQueryKeys = {
  buckets: (): QueryKey => ['buckets'],
  files: (bucketId: string): QueryKey => ['files', bucketId],
} as const;

export function useMspClient() {
  const { data } = useQuery({
    queryKey: ['mspClient'],
    // queryFn: () => mspService.createMockClient(), // TODO: change to createClient when MSP is ready
    queryFn: () => mspService.createClient('http://127.0.0.1:8080'), // TODO: change to createClient when MSP is ready
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
  });
  return data;
}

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
