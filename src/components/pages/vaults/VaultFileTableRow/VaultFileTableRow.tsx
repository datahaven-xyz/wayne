import { FileRowActionIcon } from '@/components/pages/vaults/FileRowActionIcon';
import type { VaultFile } from '@/components/pages/vaults/vaults.types';
import { formatDate } from '@/utils/date/date';
import { Group, Table, Text } from '@mantine/core';
import {
  IconFile,
  IconFileText,
  IconFileTypeJpg,
  IconFileTypePng,
  IconFileZip,
  IconPdf,
} from '@tabler/icons-react';
import type { JSX } from 'react';

type Props = {
  file: VaultFile;
  index: number;
};

const mimeTypeToIcon = {
  'image/png': IconFileTypePng,
  'image/jpeg': IconFileTypeJpg,
  'image/jpg': IconFileTypeJpg,
  'application/pdf': IconPdf,
  'application/zip': IconFileZip,
  'application/x-zip-compressed': IconFileZip,
  'text/plain': IconFileText,
} as const;

const getIconForMimeType = (mimeType: string): JSX.Element => {
  const IconComponent =
    mimeTypeToIcon[mimeType as keyof typeof mimeTypeToIcon] || IconFile;
  return <IconComponent size={25} stroke={1.5} />;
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
