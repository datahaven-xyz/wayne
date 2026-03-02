import type { JSX } from 'react';
import {
  type DappFilesAndVirtualFolders,
  isFile,
  isFolder,
  isPendingFile,
  isVirtualFolder,
} from '@/services/mspService/types';
import type { HexString } from '@/types/hex';

import { FileRow } from './rows/FileRow';
import { FolderRow } from './rows/FolderRow';
import { PendingFileRow } from './rows/PendingFileRow';
import { VirtualFolderRow } from './rows/VirtualFolderRow';

type Props = {
  items: DappFilesAndVirtualFolders[];
  bucketId: HexString;
  page: number;
  pageSize: number;
  isReadOnly?: boolean;
};

export function FileTableRows({
  items,
  bucketId,
  page,
  pageSize,
  isReadOnly = false,
}: Props): JSX.Element {
  return (
    <>
      {items.map((item, index) => {
        const globalIndex = (page - 1) * pageSize + index;

        if (isPendingFile(item)) {
          // Use name + type for pending files (no unique ID available)
          return (
            <PendingFileRow key={`p-${item.name}-${item.type}`} file={item} />
          );
        }

        if (isFolder(item)) {
          // Use name + type for folders (no unique ID available)
          return (
            <FolderRow
              key={`f-${item.name}-${item.type}`}
              folder={item}
              index={globalIndex}
            />
          );
        }

        if (isVirtualFolder(item)) {
          // Use name + type for virtual folders (no unique ID available)
          return (
            <VirtualFolderRow
              key={`vf-${item.name}-${item.type}`}
              vfolder={item}
              index={globalIndex}
            />
          );
        }

        // Use fileKey for files (unique identifier)
        if (isFile(item)) {
          return (
            <FileRow
              key={`file-${item.fileKey}`}
              file={item}
              index={globalIndex}
              bucketId={bucketId}
              isReadOnly={isReadOnly}
            />
          );
        }

        // Fallback (should never happen, but TypeScript needs it)
        return null;
      })}
    </>
  );
}
