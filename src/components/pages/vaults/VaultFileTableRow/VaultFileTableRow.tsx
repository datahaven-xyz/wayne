import { FileRowActionIcon } from '@/components/pages/vaults/FileRowActionIcon';
import type { VaultFile } from '@/components/pages/vaults/vaults.types';
import { formatDate } from '@/utils/date/date';
import { Group, Table, Text } from '@mantine/core';
import type { JSX } from 'react';
import {
  IconFile,
  IconFileText,
  IconFileTypeJpg,
  IconFileTypePng,
  IconFileZip,
  IconPdf,
} from '@tabler/icons-react';

type Props = {
  file: VaultFile;
  index: number;
};

const mimeTypeToIcon: Record<string, JSX.Element> = {
  'image/png': <IconFileTypePng size={18} stroke={1.5} />,
  'image/jpeg': <IconFileTypeJpg size={18} stroke={1.5} />,
  'image/jpg': <IconFileTypeJpg size={18} stroke={1.5} />,
  'application/pdf': <IconPdf size={18} stroke={1.5} />,
  'application/zip': <IconFileZip size={18} stroke={1.5} />,
  'application/x-zip-compressed': <IconFileZip size={18} stroke={1.5} />,
  'text/plain': <IconFileText size={18} stroke={1.5} />,
  // fallback/default
};

export const getIconForMimeType = (mimeType: string): JSX.Element => {
  return mimeTypeToIcon[mimeType] || <IconFile size={18} stroke={1.5} />;
};

export const VaultFileTableRow = ({ file, index }: Props): JSX.Element => {
  return (
    <Table.Tr key={file.name}>
      <Table.Td>{index + 1}</Table.Td>
      <Table.Td>
        <Group>
          {getIconForMimeType(file.mimeType)}
          <Text fw={500}>{file.name}</Text>
        </Group>
      </Table.Td>
      <Table.Td>{file.size}</Table.Td>
      <Table.Td>{formatDate(file.uploadedAt)}</Table.Td>
      <Table.Td>
        <Text>{file.cid}</Text>
      </Table.Td>
      <Table.Td>
        <FileRowActionIcon />
      </Table.Td>
    </Table.Tr>
  );
};
