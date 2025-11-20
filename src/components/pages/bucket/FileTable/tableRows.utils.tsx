import type { JSX } from 'react';
import {
  type DappFilesAndVirtualFolders,
  isFolder,
  isPendingFile,
  isVirtualFolder,
} from '@/services/mspService/types';

import { FileRow } from './rows/FileRow';
import { FolderRow } from './rows/FolderRow';
import { PendingFileRow } from './rows/PendingFileRow';
import { VirtualFolderRow } from './rows/VirtualFolderRow';

export function createTableRows(
  items: DappFilesAndVirtualFolders[],
  bucketId: string,
  page: number,
  pageSize: number,
): JSX.Element[] {
  return items.map((item, index) => {
    const globalIndex = (page - 1) * pageSize + index;

    if (isPendingFile(item)) {
      return <PendingFileRow key={`p-${item.name}`} file={item} />;
    }

    if (isFolder(item)) {
      return (
        <FolderRow key={`f-${item.name}`} folder={item} index={globalIndex} />
      );
    }

    if (isVirtualFolder(item)) {
      return (
        <VirtualFolderRow
          key={`vf-${item.name}`}
          vfolder={item}
          index={globalIndex}
        />
      );
    }

    return (
      <FileRow
        key={`file-${item.name}`}
        file={item}
        index={globalIndex}
        bucketId={bucketId}
      />
    );
  });
}
