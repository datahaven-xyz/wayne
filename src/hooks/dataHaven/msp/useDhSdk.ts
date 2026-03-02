import { useQuery } from '@tanstack/react-query';
import { useDhBalances } from '@/hooks/chain/substrate/useDhChainBalances';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { useChainConfig } from '@/hooks/useChainConfig';
import { useIsTokenValid } from '@/state/tokens';
import type { HexString } from '@/types/hex';

export function useBucketList() {
  const service = useMspClient();
  const isMspAuthValid = useIsTokenValid();
  const enabled = !!service && !!isMspAuthValid;

  const query = useQuery({
    queryKey: ['buckets', service?.config.baseUrl],
    queryFn: () => service!.listBuckets(),
    enabled: enabled,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
  };
}

export function useStorageStats() {
  const service = useMspClient();
  const isMspAuthValid = useIsTokenValid();
  const enabled = !!service && !!isMspAuthValid;

  const query = useQuery({
    queryKey: ['storageStats', service?.config.baseUrl],
    queryFn: () => service!.getStorageStats(),
    enabled: enabled,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
  };
}

export function useBucket(id: string, options?: { skipAuth?: boolean }) {
  const service = useMspClient();
  const isMspAuthValid = useIsTokenValid();
  const skipAuth = options?.skipAuth ?? false;
  const enabled = !!service && (skipAuth || !!isMspAuthValid) && !!id;

  const query = useQuery({
    queryKey: ['bucket', service?.config.baseUrl, id],
    queryFn: () => service!.getBucketById(id),
    enabled: enabled,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
  };
}

export function useMspHealth() {
  const service = useMspClient();
  const enabled = !!service;

  const query = useQuery({
    queryKey: ['mspHealth', service?.config.baseUrl],
    queryFn: () => service!.getHealthStatus(),
    enabled: enabled,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
  };
}

export function useMspInfo() {
  const service = useMspClient();
  const enabled = !!service;

  const query = useQuery({
    queryKey: ['mspInfo', service?.config.baseUrl],
    queryFn: () => service!.getServiceInfo(),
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
  bucketId: HexString;
  fileKey: HexString;
  enabled?: boolean;
}) {
  const service = useMspClient();

  const enabled = !!service && !!bucketId && !!fileKey && enabledParam;

  const query = useQuery({
    queryKey: ['fileInfo', service?.config.baseUrl, bucketId, fileKey],
    queryFn: () => service!.getFileInfo(bucketId, fileKey),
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
  const service = useMspClient();
  const isMspAuthValid = useIsTokenValid();
  const enabled = !!service && !!isMspAuthValid;

  const query = useQuery({
    queryKey: ['paymentsStreams', service?.config.baseUrl],
    queryFn: async () => await service!.listPaymentStreams(),
    enabled: enabled,
    refetchOnWindowFocus: true,
    staleTime: Number.POSITIVE_INFINITY,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
  };
}

export function useValuePropositions() {
  const service = useMspClient();
  const isMspAuthValid = useIsTokenValid();
  const enabled = !!service && !!isMspAuthValid;

  const query = useQuery({
    queryKey: ['valuePropositions', service?.config.baseUrl],
    queryFn: async () => await service!.listValuePropositions(),
    enabled: enabled,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
  };
}
