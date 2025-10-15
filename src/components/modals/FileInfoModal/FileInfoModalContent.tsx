import { Divider, Group, Stack } from '@mantine/core';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { FileInfoRow } from '@/components/modals/FileInfoModal/FileInfoRow';
import { PageLoader } from '@/components/PageLoader';
import { TransparentButton } from '@/components/TransparentButton';
import { useDownloadByKey } from '@/hooks/dataHaven/msp/downloadFIle/useDownloadByKey';
import { useFileInfo } from '@/hooks/dataHaven/msp/useDhSdk';
import type { DappFile } from '@/services/mspService/types';
import { formatDate } from '@/utils/date/date';

interface Props {
  close: () => void;
  bucketId: string;
  file: DappFile;
}

export function FileInfoModalContent({
  file,
  bucketId,
  close,
}: Props): JSX.Element {
  const { downloadByKey, isLoading: isDownloading } = useDownloadByKey(file);
  const { data: fileInfo, isLoading: isLoadingFileInfo } = useFileInfo(
    bucketId,
    file.fileKey,
  );

  if (isLoadingFileInfo) {
    return <PageLoader />;
  }

  return (
    <>
      <Divider />
      <Stack mt="xs" gap="sm">
        <FileInfoRow label="Size" value={`${file.sizeBytes} Bytes`} />
        {fileInfo?.uploadedAt && (
          <FileInfoRow
            label="Uploaded At"
            value={formatDate(new Date(fileInfo?.uploadedAt ?? ''))}
          />
        )}
        <FileInfoRow label="Location" value={fileInfo?.location} />
        <FileInfoRow
          label="Is Public"
          value={fileInfo?.isPublic ? 'Yes' : 'No'}
        />
        <FileInfoRow label="Filetype" value={file.type} />
        <FileInfoRow
          label="File Key"
          value={fileInfo?.fileKey}
          copyable
          truncate
        />
        <FileInfoRow
          label="Fingerprint"
          value={fileInfo?.fingerprint}
          copyable
          truncate
        />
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
