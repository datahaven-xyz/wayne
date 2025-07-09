import { Divider, Stack } from '@mantine/core';
import type { JSX } from 'react';
import { FileInfoRow } from '@/components/modals/FileInfoModal/FileInfoRow';
import type { VaultFile } from '@/components/pages/vaults/vaults.types';
import { formatDate } from '@/utils/date/date';

interface Props {
  close: () => void;
  fileInfo: VaultFile;
}

export function FileInfoModalContent({ fileInfo }: Props): JSX.Element {
  return (
    <>
      <Divider />
      <Stack mt="xs" gap="sm">
        <FileInfoRow
          label="Expiration Date"
          value={formatDate(fileInfo.expirationDate)}
        />
        <FileInfoRow label="CID" value={fileInfo.cid} copyable />
        <FileInfoRow
          label="Transaction ID"
          value={fileInfo.transactionId}
          copyable
          truncate
        />
        <FileInfoRow label="Uploaded" value={formatDate(fileInfo.uploadedAt)} />
        <FileInfoRow label="Stored" value={formatDate(fileInfo.storedAt)} />
        <FileInfoRow
          label="Last Modified"
          value={formatDate(fileInfo.lastModified)}
        />
        <FileInfoRow label="Size" value={`${fileInfo.size} MB`} />
        <FileInfoRow label="Filetype" value={fileInfo.mimeType} />
        <FileInfoRow label="Exif Data" value={'Additional Fields'} />
      </Stack>
    </>
  );
}
