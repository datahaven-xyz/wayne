import { type QueryKey, useMutation, useQuery } from '@tanstack/react-query';
import { mspService } from '@/services/dhSdkService';


export const dhSdkQueryKeys = {
  buckets: (): QueryKey => ['buckets'],
  files: (bucketId: string): QueryKey => ['files', bucketId],
} as const;

export function useMspClient() {
  const { data } = useQuery({
    queryKey: ['mspClient'],
    queryFn: () => mspService.createMockClient(), // TODO: change to createClient when MSP is ready
    staleTime: Infinity,
    gcTime: Infinity,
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

// ts-unused-exports:disable-next-line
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
