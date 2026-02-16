import { Divider, Group, Stack } from '@mantine/core';
import mime from 'mime-types';
import { Activity, type JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { ErrorText } from '@/components/ErrorText';
import { FileInfoRow } from '@/components/modals/FileInfoModal/FileInfoRow';
import { openFilePreviewModal } from '@/components/modals/FilePreviewModal/FilePreviewModal';
import { OffsiteLink } from '@/components/OffsiteLink';
import { PageLoader } from '@/components/PageLoader';
import { TransparentButton } from '@/components/TransparentButton';
import { useDownloadUrl } from '@/hooks/dataHaven/msp/downloadFIle/useDownloadUrl';
import { useBucket, useFileInfo } from '@/hooks/dataHaven/msp/useDhSdk';
import { useChainConfig } from '@/hooks/useChainConfig';
import type { DappFile } from '@/services/mspService/types';
import classes from '@/styles/common.module.css';
import { formatDate } from '@/utils/date/date';
import { formatFileSize } from '@/utils/fileSize/fileSize';
import { isPreviewMimeType } from '@/utils/mimeType/mimeType';
import { resolveDownloadUrl, resolvePreviewUrl } from '@/utils/resolveFileUrl';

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
    data: fileInfo,
    isLoading,
    isError,
    error,
  } = useFileInfo({ bucketId, fileKey: file.fileKey });

  const { data: bucket } = useBucket(bucketId);
  const isPublic = bucket?.isPublic ?? false;

  const fileMimeType = mime.lookup(file.name);
  const canPreview = !isPublic
    ? true
    : fileMimeType && isPreviewMimeType(fileMimeType);

  const publicDownloadUrl = useDownloadUrl(file);

  const fileUrlParams = {
    fileKey: file.fileKey,
    bucketId,
    isPublic,
    chainKey: chain.key,
    mspBaseUrl: chain.mspUrl,
  };

  const downloadUrl = resolveDownloadUrl(fileUrlParams);
  const previewPagePath = resolvePreviewUrl(fileUrlParams);

  if (isLoading) {
    return <PageLoader />;
  }

  if (isError) {
    return <ErrorText>{error?.message}</ErrorText>;
  }

  const handlePreview = () => {
    close();
    openFilePreviewModal(bucketId, file);
  };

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
          label="Transaction"
          value={
            <OffsiteLink
              copyable
              label={'View in explorer'}
              url={chain.getTransactionUrl({ txHash: fileInfo?.txHash })}
              withConfirm={false}
            />
          }
        />
        <Activity mode={isPublic ? 'visible' : 'hidden'}>
          <FileInfoRow
            label="URL"
            value={
              <OffsiteLink
                copyable
                label="File Download URL"
                url={publicDownloadUrl}
                withConfirm={false}
              />
            }
          />
        </Activity>
        <Activity mode={canPreview ? 'visible' : 'hidden'}>
          <FileInfoRow
            label="Preview URL"
            value={
              <OffsiteLink
                copyable
                label="File Preview URL"
                url={`${window.location.origin}${previewPagePath}`}
                withConfirm={false}
              />
            }
          />
        </Activity>
      </Stack>
      <Group
        className={classes.ModalButtonsContainer}
        justify="flex-end"
        mt="xl"
      >
        <TransparentButton size="sm" onClick={close}>
          Close
        </TransparentButton>
        <Activity mode={canPreview ? 'visible' : 'hidden'}>
          <TransparentButton size="sm" onClick={handlePreview}>
            Preview
          </TransparentButton>
        </Activity>
        <ActionButton
          size="sm"
          onClick={() =>
            window.open(downloadUrl, '_blank', 'noopener,noreferrer')
          }
          disabled={isError}
          isLoading={isLoading}
        >
          Download
        </ActionButton>
      </Group>
    </>
  );
}
