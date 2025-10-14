import { useMemo } from 'react';
import { useFileList } from '@/hooks/dataHaven/msp/useFileList';
import type {
  DappFilesAndVirtualFolders,
  DappVirtualFolder,
} from '@/services/mspService/types';
import { useVirtualFolders } from '@/state/virtualFolders/virtualFolders.hooks';

export function useFileAndVirtualFolders(
  bucketId: string,
  path?: string,
): { files: DappFilesAndVirtualFolders[]; isLoading: boolean } {
  const { data: files, isLoading } = useFileList(bucketId, path);
  const virtualFolders = useVirtualFolders(bucketId, path);

  const filesAndVirtualFolders = useMemo(() => {
    const mapped = virtualFolders.map<DappVirtualFolder>((folder) => ({
      name: folder,
      type: 'virtual-folder' as const,
    }));
    return [...mapped, ...(files ?? [])];
  }, [files, virtualFolders]);

  return { files: filesAndVirtualFolders, isLoading };
}
