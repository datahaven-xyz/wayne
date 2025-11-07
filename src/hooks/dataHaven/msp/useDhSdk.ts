import { useQuery } from '@tanstack/react-query';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { mspService } from '@/services/mspService';
import { useIsMspTokenValid } from '@/state/tokens/tokens.hooks';

export function useBucketList() {
  const client = useMspClient();
  const isMspAuthValid = useIsMspTokenValid();
  const enabled = !!client && !!isMspAuthValid;

  const query = useQuery({
    queryKey: ['buckets', client?.config.baseUrl],
    queryFn: () => mspService.getBucketList(client!),
    enabled: enabled,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
  };
}

export function useBucket(id: string) {
  const client = useMspClient();
  const isMspAuthValid = useIsMspTokenValid();
  const enabled = !!client && !!isMspAuthValid && !!id;

  const query = useQuery({
    queryKey: ['bucket', client?.config.baseUrl, id],
    queryFn: () => mspService.getBucket(client!, id),
    enabled: enabled,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
  };
}

export function useMspHealth() {
  const client = useMspClient();
  const enabled = !!client;

  const query = useQuery({
    queryKey: ['mspHealth', client?.config.baseUrl],
    queryFn: () => mspService.getHealth(client!),
    enabled: enabled,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
  };
}

export function useMspInfo() {
  const client = useMspClient();
  const enabled = !!client;

  const query = useQuery({
    queryKey: ['mspInfo', client?.config.baseUrl],
    queryFn: () => mspService.getInfo(client!),
    enabled: enabled,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
  };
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
  const isMspAuthValid = useIsMspTokenValid();
  const enabled =
    !!client && !!isMspAuthValid && !!bucketId && !!fileKey && enabledParam;

  const query = useQuery({
    queryKey: ['fileInfo', client?.config.baseUrl, bucketId, fileKey],
    queryFn: () => mspService.getFileInfo(client!, bucketId, fileKey),
    enabled: enabled,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
  };
}

export function usePaymentsStreams() {
  const client = useMspClient();
  const isMspAuthValid = useIsMspTokenValid();
  const enabled = !!client && !!isMspAuthValid;

  const query = useQuery({
    queryKey: ['paymentsStreams', client?.config.baseUrl],
    queryFn: async () => await mspService.getPaymentStreams(client!),
    enabled: enabled,
    refetchOnWindowFocus: true,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
  };
}

export function useValuePropositions() {
  const client = useMspClient();
  const isMspAuthValid = useIsMspTokenValid();
  const enabled = !!client && !!isMspAuthValid;

  const query = useQuery({
    queryKey: ['valuePropositions', client?.config.baseUrl],
    queryFn: async () => await mspService.getValuePropositions(client!),
    enabled: enabled,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
  };
}
