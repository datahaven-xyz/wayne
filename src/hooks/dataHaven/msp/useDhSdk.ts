import { useQuery } from '@tanstack/react-query';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { mspService } from '@/services/mspService';
import { useIsMspAuthValid } from '@/state/mspAuth/mspAuth.hooks';

export function useBucketList() {
  const client = useMspClient();
  const isMspAuthValid = useIsMspAuthValid();
  const enabled = !!client && !!isMspAuthValid;

  return useQuery({
    queryKey: ['buckets', client?.config.baseUrl],
    queryFn: () => mspService.getBucketList(client!),
    enabled: enabled,
  });
}

export function useBucket(id: string) {
  const client = useMspClient();
  const isMspAuthValid = useIsMspAuthValid();
  const enabled = !!client && !!isMspAuthValid && !!id;

  return useQuery({
    queryKey: ['bucket', client?.config.baseUrl, id],
    queryFn: () => mspService.getBucket(client!, id),
    enabled: enabled,
  });
}

export function useMspHealth() {
  const client = useMspClient();
  const enabled = !!client;

  return useQuery({
    queryKey: ['mspHealth', client?.config.baseUrl],
    queryFn: () => mspService.getHealth(client!),
    enabled: enabled,
  });
}

export function useMspInfo() {
  const client = useMspClient();
  const enabled = !!client;

  return useQuery({
    queryKey: ['mspInfo', client?.config.baseUrl],
    queryFn: () => mspService.getInfo(client!),
    enabled: enabled,
  });
}

export function useFileInfo({
  bucketId,
  fileKey,
  enabled: enabledParam = true,
}: {
  bucketId: string;
  fileKey: string;
  enabled?: boolean;
}) {
  const client = useMspClient();
  const isMspAuthValid = useIsMspAuthValid();
  const enabled =
    !!client && !!isMspAuthValid && !!bucketId && !!fileKey && enabledParam;

  return useQuery({
    queryKey: ['fileInfo', client?.config.baseUrl, bucketId, fileKey],
    queryFn: () => mspService.getFileInfo(client!, bucketId, fileKey),
    enabled: enabled,
  });
}

export function usePaymentsStreams() {
  const client = useMspClient();
  const isMspAuthValid = useIsMspAuthValid();
  const enabled = !!client && !!isMspAuthValid;

  return useQuery({
    queryKey: ['paymentsStreams', client?.config.baseUrl],
    queryFn: async () => await mspService.getPaymentStreams(client!),
    enabled: enabled,
    refetchOnWindowFocus: true,
  });
}

export function useValuePropositions() {
  const client = useMspClient();
  const isMspAuthValid = useIsMspAuthValid();
  const enabled = !!client && !!isMspAuthValid;

  return useQuery({
    queryKey: ['valuePropositions', client?.config.baseUrl],
    queryFn: async () => await mspService.getValuePropositions(client!),
    enabled: enabled,
  });
}
