import { Divider, Group, Stack } from '@mantine/core';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { FileInfoRow } from '@/components/modals/FileInfoModal/FileInfoRow';
import { TransparentButton } from '@/components/TransparentButton';
import { useDownloadByKey } from '@/hooks/dataHaven/msp/downloadFIle/useDownloadByKey';
import type { DappFile } from '@/services/mspService/files.mapper';

interface Props {
  close: () => void;
  fileInfo: DappFile;
}

export function FileInfoModalContent({ fileInfo, close }: Props): JSX.Element {
  const { downloadByKey, isLoading: isDownloading } =
    useDownloadByKey(fileInfo);
  // const mockDate = new Date().getDate();
  return (
    <>
      <Divider />
      <Stack mt="xs" gap="sm">
        {/* <FileInfoRow label="Expiration Date" value={mockDate} /> */}
        <FileInfoRow label="CID" value={fileInfo.fileKey} copyable truncate />
        {/* <FileInfoRow
          label="Transaction ID"
          value={'mock id'}
          copyable
          truncate
        />
        <FileInfoRow label="Uploaded" value={formatDate(mockDate)} />
        <FileInfoRow label="Stored" value={formatDate(mockDate)} />
        <FileInfoRow label="Last Modified" value={formatDate(mockDate)} /> */}
        <FileInfoRow label="Size" value={`${fileInfo.sizeBytes} MB`} />
        <FileInfoRow label="Filetype" value={fileInfo.type} />
        {/* <FileInfoRow label="Exif Data" value={'Additional Fields'} /> */}
      </Stack>
      <Group justify="flex-end" mt="md">
        <TransparentButton onClick={close}>Close</TransparentButton>
        <ActionButton
          onClick={() => downloadByKey()}
          disabled={isDownloading}
          isLoading={isDownloading}
        >
          Download
        </ActionButton>
      </Group>
    </>
  );
}
