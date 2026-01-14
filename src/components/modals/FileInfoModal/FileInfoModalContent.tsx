import { Divider, Group, Stack } from '@mantine/core';
import mime from 'mime-types';
import { type JSX, useMemo } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { ErrorText } from '@/components/ErrorText';
import { FileInfoRow } from '@/components/modals/FileInfoModal/FileInfoRow';
import { OffsiteLink } from '@/components/OffsiteLink';
import { PageLoader } from '@/components/PageLoader';
import { TransparentButton } from '@/components/TransparentButton';
import { env } from '@/env.mjs';
import { useDownloadByKey } from '@/hooks/dataHaven/msp/downloadFIle/useDownloadByKey';
import { useBucket, useFileInfo } from '@/hooks/dataHaven/msp/useDhSdk';
import { useChainConfig } from '@/hooks/useChainConfig';
import type { DappFile } from '@/services/mspService/types';
import classes from '@/styles/common.module.css';
import { formatDate } from '@/utils/date/date';
import { formatFileSize } from '@/utils/fileSize/fileSize';
import { isPreviewMimeType } from '@/utils/mimeType/mimeType';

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
  const chain = useChainConfig();
  const {
    downloadByKey,
    isLoading: isDownloading,
    isError: isErrorDownloading,
    error: errorDownloading,
  } = useDownloadByKey(file);
  const {
    data: fileInfo,
    isLoading: isLoadingFileInfo,
    isError: isErrorFileInfo,
    error: errorFileInfo,
  } = useFileInfo({ bucketId, fileKey: file.fileKey });

  const { data: bucket } = useBucket(bucketId);
  const isPublic = bucket?.isPublic;

  const isError = isErrorFileInfo || isErrorDownloading;
  const error = errorFileInfo || errorDownloading;

  const downloadUrl = useMemo(() => {
    const searchParams = new URLSearchParams({
      chainKey: chain.key,
      bucketId,
      fileKey: file.fileKey,
      action: 'download',
    });

    return `${env.NEXT_PUBLIC_REOWN_PROJECT_URL}/api/dt/?${searchParams.toString()}`;
  }, [bucketId, chain.key, file.fileKey]);

  const previewUrl = useMemo(() => {
    const searchParams = new URLSearchParams({
      chainKey: chain.key,
      bucketId,
      fileKey: file.fileKey,
      action: 'preview',
    });

    return `${env.NEXT_PUBLIC_REOWN_PROJECT_URL}/api/dt/?${searchParams.toString()}`;
  }, [bucketId, chain.key, file.fileKey]);

  const fileMimeType = mime.lookup(file.name);

  // Allow preview and download for private files
  const canPreview = !isPublic
    ? true
    : fileMimeType && isPreviewMimeType(fileMimeType);

  if (isLoadingFileInfo) {
    return <PageLoader />;
  }

  if (isError) {
    return <ErrorText>{error?.message}</ErrorText>;
  }

  return (
    <>
      <Divider />
      <Stack mt="xs" gap="sm">
        <FileInfoRow
          label="Size"
          value={`${formatFileSize(file.sizeBytes, 'en')}`}
        />
        {fileInfo?.uploadedAt && (
          <FileInfoRow
            label="Uploaded At"
            value={formatDate(fileInfo?.uploadedAt ?? '')}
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
        <FileInfoRow
          label="URL"
          value={
            <OffsiteLink
              copyable
              label={
                isPublic ? 'File Download URL' : 'Private File Download URL'
              }
              url={downloadUrl}
              withConfirm={false}
            />
          }
        />
        {canPreview && (
          <FileInfoRow
            label={isPublic ? 'Preview URL' : 'Private Preview URL'}
            value={
              <OffsiteLink
                copyable
                label={
                  bucket?.isPublic
                    ? 'File Preview URL'
                    : 'Private File Preview URL'
                }
                url={previewUrl}
                withConfirm={false}
              />
            }
          />
        )}
      </Stack>
      <Group
        className={classes.ModalButtonsContainer}
        justify="flex-end"
        mt="xl"
      >
        <TransparentButton size="sm" onClick={close}>
          Close
        </TransparentButton>
        <ActionButton
          size="sm"
          onClick={() => downloadByKey()}
          disabled={isDownloading || isErrorFileInfo}
          isLoading={isDownloading || isLoadingFileInfo}
        >
          Download
        </ActionButton>
      </Group>
    </>
  );
}
