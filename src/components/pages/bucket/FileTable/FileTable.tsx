import { Card, ScrollArea, Table } from '@mantine/core';
import type { JSX } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { FileTableRow } from '@/components/pages/bucket/FileTableRow';
import type { DappFilesAndVirtualFolders } from '@/services/mspService/types';
import type { PendingFile } from '@/state/pendingFiles/pendingFiles.atoms';
import { PendingFileTableRow } from '../PendingFileTableRow/PendingFileTableRow';

export const FileTable = ({
  files,
  pendingFiles,
  bucketId,
}: {
  files: DappFilesAndVirtualFolders[];
  pendingFiles?: PendingFile[];
  bucketId: string;
}): JSX.Element => {
  const rows = files?.map((element, index) => {
    return (
      <FileTableRow
        key={element.name}
        file={element}
        index={index}
        bucketId={bucketId}
      />
    );
  });

  const pendingRows = pendingFiles?.map((pendingFile) => {
    return <PendingFileTableRow key={pendingFile.name} file={pendingFile} />;
  });

  return (
    <Card mt={'md'}>
      <ScrollArea>
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th w={30}>{'#'}</Table.Th>
              <Table.Th>Name</Table.Th>
              <Table.Th>Size</Table.Th>
              {/* <Table.Th>Uploaded</Table.Th> */}
              <Table.Th>CID</Table.Th>
              <Table.Th w={30}>{''}</Table.Th>
            </Table.Tr>
          </Table.Thead>
          {(rows || pendingRows) && (
            <Table.Tbody>{(rows ?? []).concat(pendingRows ?? [])}</Table.Tbody>
          )}
        </Table>
        {!rows?.length && !pendingRows?.length && (
          <NoRecordsFound label="No files found" />
        )}
      </ScrollArea>
    </Card>
  );
};
