import { useQuery } from '@tanstack/react-query';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { mspService } from '@/services/mspService';

export function useBucketList() {
  const client = useMspClient();
  return useQuery({
    queryKey: ['buckets', client?.config.baseUrl],
    queryFn: () => mspService.getBucketList(client!),
    enabled: !!client,
  });
}

export function useBucket(id: string) {
  const client = useMspClient();
  return useQuery({
    queryKey: ['bucket', client?.config.baseUrl, id],
    queryFn: () => mspService.getBucket(client!, id),
    enabled: !!client && !!id,
  });
}

export function useFileList(bucketId: string, path?: string) {
  const client = useMspClient();
  return useQuery({
    queryKey: ['files', bucketId, path],
    queryFn: async () => await mspService.getFileList(client!, bucketId, path),
    enabled: !!client && !!bucketId,
    refetchOnWindowFocus: true,
  });
}

export function useMspHealth() {
  const client = useMspClient();
  return useQuery({
    queryKey: ['mspHealth', client?.config.baseUrl],
    queryFn: () => mspService.getHealth(client!),
    enabled: !!client,
  });
}

export function useMspInfo() {
  const client = useMspClient();
  return useQuery({
    queryKey: ['mspInfo', client?.config.baseUrl],
    queryFn: () => mspService.getInfo(client!),
    enabled: !!client,
  });
}
