import { Divider, Stack } from '@mantine/core';
import type { FileEntry } from '@storagehub-sdk/msp-client';
import type { JSX } from 'react';
import { FileInfoRow } from '@/components/modals/FileInfoModal/FileInfoRow';
import { formatDate } from '@/utils/date/date';

interface Props {
  close: () => void;
  fileInfo: FileEntry;
}

export function FileInfoModalContent({ fileInfo }: Props): JSX.Element {
  const mockDate = new Date().getDate();
  return (
    <>
      <Divider />
      <Stack mt="xs" gap="sm">
        <FileInfoRow label="Expiration Date" value={mockDate} />
        <FileInfoRow label="CID" value={fileInfo.fileKey} copyable />
        <FileInfoRow
          label="Transaction ID"
          value={'mock id'}
          copyable
          truncate
        />
        <FileInfoRow label="Uploaded" value={formatDate(mockDate)} />
        <FileInfoRow label="Stored" value={formatDate(mockDate)} />
        <FileInfoRow label="Last Modified" value={formatDate(mockDate)} />
        <FileInfoRow label="Size" value={`${fileInfo.sizeBytes} MB`} />
        <FileInfoRow label="Filetype" value={fileInfo.type} />
        <FileInfoRow label="Exif Data" value={'Additional Fields'} />
      </Stack>
    </>
  );
}
