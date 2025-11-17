import { useInterval, useTimeout } from '@mantine/hooks';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { mspService } from '@/services/mspService';
import { useIsMspAuthValid } from '@/state/mspAuth/mspAuth.hooks';

export function useFileList(bucketId: string, path?: string) {
  const client = useMspClient();
  const isMspAuthValid = useIsMspAuthValid();
  const enabled = !!client && !!isMspAuthValid && !!bucketId;

  const query = useQuery({
    queryKey: ['files', bucketId, path],
    queryFn: async () => await mspService.getFileList(client!, bucketId, path),
    enabled: enabled,
  });

  return {
    ...query,
    isLoading: !enabled || query.isLoading,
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
