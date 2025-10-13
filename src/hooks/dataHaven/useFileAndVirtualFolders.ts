import { useMemo } from 'react';
import { useFileList } from '@/hooks/dataHaven/msp/useFileList';
import type { DappFileOrFolder } from '@/services/mspService/files.mapper';
import { useVirtualFolders } from '@/state/virtualFolders/virtualFolders.hooks';

type VirtualFolder = {
  name: string;
  type: 'virtual-folder';
};

export type FilesAndVirtualFolders = DappFileOrFolder | VirtualFolder;

export const isVirtualFolder = (
  file: FilesAndVirtualFolders,
): file is VirtualFolder => {
  return file.type === 'virtual-folder';
};

export function useFileAndVirtualFolders(
  bucketId: string,
  path?: string,
): { files: FilesAndVirtualFolders[]; isLoading: boolean } {
  const { data: files, isLoading } = useFileList(bucketId, path);
  const virtualFolders = useVirtualFolders(bucketId, path);

  const filesAndVirtualFolders = useMemo(() => {
    const mapped = virtualFolders.map<VirtualFolder>((folder) => ({
      name: folder,
      type: 'virtual-folder' as const,
    }));
    return [...mapped, ...(files ?? [])];
  }, [files, virtualFolders]);

  return { files: filesAndVirtualFolders, isLoading };
}
