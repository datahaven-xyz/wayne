'use client';

import { Group } from '@mantine/core';
import { IconDownload } from '@tabler/icons-react';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { ErrorText } from '@/components/ErrorText';
import { FilePreview } from '@/components/FilePreview/FilePreview';
import { PageLoader } from '@/components/PageLoader';
import { TransparentButton } from '@/components/TransparentButton';
import { useBucket } from '@/hooks/dataHaven/msp/useDhSdk';
import { useChainConfig } from '@/hooks/useChainConfig';
import type { DappFile } from '@/services/mspService/types';
import classes from '@/styles/common.module.css';
import type { HexString } from '@/types/hex';
import {
  resolveContentUrl,
  resolveDownloadUrl,
  resolvePreviewUrl,
} from '@/utils/resolveFileUrl';

interface Props {
  close: () => void;
  bucketId: HexString;
  file: DappFile;
}

export function FilePreviewModalContent({
  file,
  bucketId,
}: Props): JSX.Element {
  const chain = useChainConfig();
  const { data: bucket, isLoading, isError, error } = useBucket(bucketId);

  if (isLoading) {
    return <PageLoader />;
  }

  if (isError) {
    return <ErrorText>{error?.message}</ErrorText>;
  }

  const isPublic = bucket?.isPublic ?? false;

  const fileUrlParams = {
    fileKey: file.fileKey,
    bucketId,
    isPublic,
    chainKey: chain.key,
    mspBaseUrl: chain.mspUrl,
  };

  const contentUrl = resolveContentUrl(fileUrlParams);
  const downloadUrl = resolveDownloadUrl(fileUrlParams);
  const previewRoute = resolvePreviewUrl(fileUrlParams);

  return (
    <>
      <FilePreview
        previewUrl={contentUrl}
        fileName={file.name}
        downloadUrl={downloadUrl}
      />
      <Group
        className={classes.ModalButtonsContainer}
        justify="flex-end"
        mt="md"
      >
        <TransparentButton
          size="sm"
          onClick={() =>
            window.open(previewRoute, '_blank', 'noopener,noreferrer')
          }
        >
          Open in new tab
        </TransparentButton>
        <ActionButton
          size="sm"
          leftSection={<IconDownload size={16} />}
          onClick={() =>
            window.open(downloadUrl, '_blank', 'noopener,noreferrer')
          }
        >
          Download
        </ActionButton>
      </Group>
    </>
  );
}
