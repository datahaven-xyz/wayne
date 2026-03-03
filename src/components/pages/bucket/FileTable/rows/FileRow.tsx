import { Group, Table, Text } from '@mantine/core';
import type { JSX } from 'react';
import { CopyIcon } from '@/components/CopyIcon';
import { FileStatus } from '@/components/FileStatus';
import { openFileInfoModal } from '@/components/modals/FileInfoModal';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
import { FileRowActionIcon } from '@/components/pages/bucket/FileRowActionIcon';
import type { DappFile } from '@/services/mspService/types';
import type { HexString } from '@/types/hex';
import { ellipsis } from '@/utils/address';
import { formatDate } from '@/utils/date/date';
import { getIconForMimeType } from '@/utils/fileIcons';
import { formatFileSize } from '@/utils/fileSize/fileSize';

type Props = {
  file: DappFile;
  index: number;
  bucketId: HexString;
  isReadOnly?: boolean;
};

export function FileRow({
  file,
  index,
  bucketId,
  isReadOnly = false,
}: Props): JSX.Element {
  const Icon = getIconForMimeType(file);

  const handleClick = (_e: React.MouseEvent<HTMLTableRowElement>) => {
    openFileInfoModal(bucketId, file);
  };

  return (
    <Table.Tr
      key={file.name + index}
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      role="button"
      data-testid={'file-table-row'}
      data-file-status={file.status}
    >
      <Table.Td>
        <Group wrap="nowrap" style={{ overflow: 'hidden' }}>
          <Icon size={ICON_SIZE_TABLE} stroke={1.5} />
          <Text
            lineClamp={1}
            style={{
              wordBreak: 'break-all',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
            fw={700}
          >
            {file.name}
          </Text>
        </Group>
      </Table.Td>

      <Table.Td>
        <Group justify="center" gap="xs" wrap="nowrap">
          <Text>{ellipsis(file.fileKey, 7, 7)}</Text>
          <CopyIcon value={file.fileKey} size={16} />
        </Group>
      </Table.Td>

      <Table.Td>
        {'status' in file ? <FileStatus w={'100%'} status={file.status} /> : ''}
      </Table.Td>

      <Table.Td ta={'center'}>{formatDate(file.uploadedAt)}</Table.Td>

      <Table.Td ta={'center'}>{formatFileSize(file.sizeBytes)}</Table.Td>

      <Table.Td ta={'center'}>
        <FileRowActionIcon
          file={file}
          bucketId={bucketId}
          isReadOnly={isReadOnly}
        />
      </Table.Td>
    </Table.Tr>
  );
}
