import type { FileEntry } from '@storagehub-sdk/msp-client';
import { useMemo } from 'react';
import { useFileList } from '@/hooks/dataHaven/msp/useFileList';
import { useVirtualFolders } from '@/state/virtualFolders/virtualFolders.hooks';

type VirtualFolder = {
  name: string;
  type: 'virtual-folder';
};

export type FilesAndVirtualFolders = FileEntry | VirtualFolder;

export const isVirtualFolder = (file: FileEntry): file is VirtualFolder => {
  return file.type === 'virtual-folder';
};

export function useFileAndVirtualFolders(
  bucketId: string,
  path?: string,
): { files: FilesAndVirtualFolders[]; isLoading: boolean } {
  const { data: files, isLoading } = useFileList(bucketId, path);
  const virtualFolders = useVirtualFolders(bucketId, path);

  const filesAndVirtualFolders = useMemo(() => {
    const mapped = virtualFolders.map((folder) => ({
      name: folder,
      type: 'virtual-folder',
    }));
    return [...mapped, ...(files ?? [])];
  }, [files, virtualFolders]);

  return { files: filesAndVirtualFolders, isLoading };
}
