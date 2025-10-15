import { useQuery } from '@tanstack/react-query';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { mspService } from '@/services/mspService/mspService';

export function useBucketList() {
  const client = useMspClient();

  return useQuery({
    queryKey: ['buckets', client?.config.baseUrl],
    queryFn: () => mspService.getBucketList(client!),
    enabled: !!client && !!client.token,
  });
}

export function useBucket(id: string) {
  const client = useMspClient();
  return useQuery({
    queryKey: ['bucket', client?.config.baseUrl, id],
    queryFn: () => mspService.getBucket(client!, id),
    enabled: !!client && !!client.token && !!id,
  });
}

export function useMspHealth() {
  const client = useMspClient();
  return useQuery({
    queryKey: ['mspHealth', client?.config.baseUrl],
    queryFn: () => mspService.getHealth(client!),
    enabled: !!client && !!client.token,
  });
}

export function useMspInfo() {
  const client = useMspClient();
  return useQuery({
    queryKey: ['mspInfo', client?.config.baseUrl],
    queryFn: () => mspService.getInfo(client!),
    enabled: !!client && !!client.token,
  });
}

export function useFileInfo(bucketId: string, fileKey: string) {
  const client = useMspClient();
  return useQuery({
    queryKey: ['fileInfo', client?.config.baseUrl, bucketId, fileKey],
    queryFn: () => mspService.getFileInfo(client!, bucketId, fileKey),
    enabled: !!client && !!client.token && !!bucketId && !!fileKey,
  });
}

export function usePaymentsStreams() {
  const client = useMspClient();

  return useQuery({
    queryKey: ['paymentsStreams', client?.config.baseUrl],
    queryFn: async () => await mspService.getPaymentStreams(client!),
    enabled: !!client && !!client.token,
    refetchOnWindowFocus: true,
  });
}
