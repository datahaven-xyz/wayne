import { useInterval, useTimeout } from '@mantine/hooks';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { mspService } from '@/services/mspService';
import type { DappFileOrFolder } from '@/services/mspService/types';
import { useIsTokenValid } from '@/state/tokens';

type UseFileListOptions = {
  onSuccess?: (files: DappFileOrFolder[]) => void;
  enabled?: boolean;
  skipAuth?: boolean;
};

export function useFileList(
  bucketId: string,
  path?: string,
  options?: UseFileListOptions,
) {
  const client = useMspClient();
  const isMspAuthValid = useIsTokenValid();
  const skipAuth = options?.skipAuth ?? false;
  const baseEnabled = !!client && (skipAuth || !!isMspAuthValid) && !!bucketId;
  const shouldFetch = baseEnabled && (options?.enabled ?? true);

  const query = useQuery({
    queryKey: ['files', bucketId, path],
    queryFn: async () => {
      const files = await mspService.getFileList(client!, bucketId, path);
      options?.onSuccess?.(files);
      return files;
    },
    enabled: shouldFetch,
  });

  return {
    ...query,
    isLoading: !baseEnabled || query.isLoading,
  };
}

export function useFileListInvalidate() {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: ['files'] });
  };
}

const INVALIDATION_INTERVAL = 30_000;
const UPDATE_RATE = 1_000;

export function useFileListInvalidateInterval() {
  const invalidateFileList = useFileListInvalidate();
  const interval = useInterval(() => invalidateFileList(), UPDATE_RATE);
  const { start } = useTimeout(() => interval.stop(), INVALIDATION_INTERVAL);

  const startInterval = () => {
    interval.start();
    start();
  };

  return { startInvalidationInterval: startInterval };
}
