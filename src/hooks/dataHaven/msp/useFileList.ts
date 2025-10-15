import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { mspService } from '@/services/mspService/mspService';

export function useFileList(bucketId: string, path?: string) {
  const client = useMspClient();
  return useQuery({
    queryKey: ['files', bucketId, path],
    queryFn: async () => await mspService.getFileList(client!, bucketId, path),
    enabled: !!client && !!client.token && !!bucketId,
    refetchOnWindowFocus: true,
  });
}

export function useFileListInvalidate() {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: ['files'] });
  };
}
