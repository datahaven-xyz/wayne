import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { mspService } from '@/services/mspService';
import { useIsMspTokenValid } from '@/state/tokens/tokens.hooks';

export function useFileList(bucketId: string, path?: string) {
  const client = useMspClient();
  const isMspAuthValid = useIsMspTokenValid();
  const enabled = !!client && !!isMspAuthValid && !!bucketId;

  const query = useQuery({
    queryKey: ['files', bucketId, path],
    queryFn: async () => await mspService.getFileList(client!, bucketId, path),
    enabled: enabled,
    refetchOnWindowFocus: true,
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
