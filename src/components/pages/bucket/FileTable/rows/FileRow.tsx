import { Group, Table, Text } from '@mantine/core';
import type { JSX } from 'react';
import { CopyIcon } from '@/components/CopyIcon';
import { FileStatus } from '@/components/FileStatus';
import { openFileInfoModal } from '@/components/modals/FileInfoModal';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
import { FileRowActionIcon } from '@/components/pages/bucket/FileRowActionIcon';
import { TruncatedText } from '@/components/TruncatedText';
import type { DappFile } from '@/services/mspService/types';
import { ellipsis } from '@/utils/address';
import { formatDate } from '@/utils/date/date';
import { getIconForMimeType } from '@/utils/fileIcons';
import { formatFileSize } from '@/utils/fileSize/fileSize';

type Props = {
  file: DappFile;
  index: number;
  bucketId: string;
};

export function FileRow({ file, index, bucketId }: Props): JSX.Element {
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
        <Group wrap="nowrap" align="center" gap="xs" style={{ minWidth: 0 }}>
          <Icon size={ICON_SIZE_TABLE} stroke={1.5} />
          <TruncatedText
            text={file.name}
            textProps={{ fw: 700 }}
            tooltipProps={{ withArrow: true }}
          />
        </Group>
      </Table.Td>

      <Table.Td>
        <Group gap="xs" wrap="nowrap">
          <Text>{ellipsis(file.fileKey, 7, 7)}</Text>
          <CopyIcon value={file.fileKey} size={16} />
        </Group>
      </Table.Td>

      <Table.Td>
        {'status' in file ? <FileStatus status={file.status} /> : ''}
      </Table.Td>

      <Table.Td>{formatDate(file.uploadedAt)}</Table.Td>

      <Table.Td>{formatFileSize(file.sizeBytes)}</Table.Td>

      <Table.Td>
        <FileRowActionIcon file={file} bucketId={bucketId} />
      </Table.Td>
    </Table.Tr>
  );
}
