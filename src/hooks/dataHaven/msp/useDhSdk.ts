import { useQuery } from '@tanstack/react-query';
import { useDhBalances } from '@/hooks/chain/substrate/useDhChainBalances';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { useChainConfig } from '@/hooks/useChainConfig';
import { mspService } from '@/services/mspService';
import { useIsTokenValid } from '@/state/tokens';

export function useBucketList() {
  const client = useMspClient();
  const isMspAuthValid = useIsTokenValid();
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

export function useStorageStats() {
  const client = useMspClient();
  const isMspAuthValid = useIsTokenValid();
  const enabled = !!client && !!isMspAuthValid;

  const query = useQuery({
    queryKey: ['storageStats', client?.config.baseUrl],
    queryFn: () => mspService.getStorageStats(client!),
    enabled: enabled,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
  };
}

export function useBucket(id: string, options?: { skipAuth?: boolean }) {
  const client = useMspClient();
  const isMspAuthValid = useIsTokenValid();
  const skipAuth = options?.skipAuth ?? false;
  const enabled = !!client && (skipAuth || !!isMspAuthValid) && !!id;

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

  const enabled = !!client && !!bucketId && !!fileKey && enabledParam;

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

const CRITICAL_RUNWAY_SECONDS = 7 * 86_400;

export function useStorageRunway() {
  const { data, isLoading: isStreamsLoading } = usePaymentsStreams();
  const config = useChainConfig();
  const balance = useDhBalances();
  const tickInterval = config.blockTime;

  const costPerSecond =
    tickInterval && data?.streams
      ? data.streams.reduce((total, stream) => {
          const costPerTick = Number(stream.costPerTick ?? 0);
          return total + costPerTick / tickInterval;
        }, 0)
      : 0;

  const timeToDepletion =
    balance?.free && costPerSecond > 0
      ? Number(balance.free) / costPerSecond
      : 0;

  const isLoading = isStreamsLoading || !config || !balance;
  const isCritical =
    timeToDepletion > 0 && timeToDepletion < CRITICAL_RUNWAY_SECONDS;

  return {
    timeToDepletion,
    isLoading,
    isCritical,
  };
}

export function usePaymentsStreams() {
  const client = useMspClient();
  const isMspAuthValid = useIsTokenValid();
  const enabled = !!client && !!isMspAuthValid;

  const query = useQuery({
    queryKey: ['paymentsStreams', client?.config.baseUrl],
    queryFn: async () => await mspService.getPaymentStreams(client!),
    enabled: enabled,
    refetchOnWindowFocus: true,
    refetchInterval: 30_000,
    refetchIntervalInBackground: true,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
  };
}

export function useValuePropositions() {
  const client = useMspClient();
  const isMspAuthValid = useIsTokenValid();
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
