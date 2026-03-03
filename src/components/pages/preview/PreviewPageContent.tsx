'use client';

import {
  ActionIcon,
  Box,
  Container,
  Group,
  Text,
  Tooltip,
} from '@mantine/core';
import { IconDownload } from '@tabler/icons-react';
import type { JSX } from 'react';
import { ErrorText } from '@/components/ErrorText';
import { FilePreview } from '@/components/FilePreview/FilePreview';
import { PageLoader } from '@/components/PageLoader';
import { getChainConfig } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { useBucket, useFileInfo } from '@/hooks/dataHaven/msp/useDhSdk';
import type { HexString } from '@/types/hex';
import { resolveContentUrl, resolveDownloadUrl } from '@/utils/resolveFileUrl';

interface Props {
  chainKey: string;
  fileId: HexString;
  bucketId: HexString;
}

export function PreviewPageContent({
  chainKey,
  fileId,
  bucketId,
}: Props): JSX.Element {
  const chain = getChainConfig(chainKey as ChainKey);
  const { data: bucket, isLoading: isBucketLoading } = useBucket(bucketId);
  const {
    data: fileInfo,
    isLoading: isFileInfoLoading,
    isError,
    error,
  } = useFileInfo({ bucketId, fileKey: fileId });

  const isLoading = isBucketLoading || isFileInfoLoading;

  if (isLoading) {
    return <PageLoader />;
  }

  if (isError) {
    return (
      <Container size="sm">
        <ErrorText>{error?.message}</ErrorText>
      </Container>
    );
  }

  const isPublic = bucket?.isPublic ?? false;
  const fileName = fileInfo?.location?.split('/').pop() || fileId;

  const fileUrlParams = {
    fileKey: fileId,
    bucketId,
    isPublic,
    chainKey: chain.key,
    mspBaseUrl: chain.mspUrl,
  };

  const contentUrl = resolveContentUrl(fileUrlParams);
  const downloadUrl = resolveDownloadUrl(fileUrlParams);

  return (
    <>
      <Box
        pos="sticky"
        top={0}
        style={{
          zIndex: 100,
          backgroundColor: 'var(--mantine-color-body)',
          borderBottom: '1px solid var(--mantine-color-default-border)',
        }}
        px="lg"
        py="sm"
      >
        <Group justify="space-between" wrap="nowrap">
          <Text fw={600} fz="sm" truncate c="dimmed">
            {fileName}
          </Text>
          <Tooltip label="Download">
            <ActionIcon
              variant="light"
              size="lg"
              onClick={() =>
                window.open(downloadUrl, '_blank', 'noopener,noreferrer')
              }
            >
              <IconDownload size={18} />
            </ActionIcon>
          </Tooltip>
        </Group>
      </Box>

      <Box
        flex={1}
        display="flex"
        style={{ alignItems: 'center', justifyContent: 'center' }}
        p="lg"
      >
        <FilePreview
          previewUrl={contentUrl}
          fileName={fileName}
          downloadUrl={downloadUrl}
        />
      </Box>
    </>
  );
}
