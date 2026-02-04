'use client';

import { Divider, Group, Stack, Text } from '@mantine/core';
import type { JSX } from 'react';
import { FileInfoRow } from '@/components/modals/FileInfoModal/FileInfoRow';
import { TransparentButton } from '@/components/TransparentButton';
import type { DappBucket } from '@/services/mspService/types';
import { formatFileSize } from '@/utils/fileSize/fileSize';

interface Props {
  bucket: DappBucket;
  close: () => void;
}

export function BucketInfoModalContent({ bucket, close }: Props): JSX.Element {
  const formattedSize = formatFileSize(bucket.sizeBytes ?? 0, 'en');

  return (
    <>
      <Divider />
      <Stack mt="xs" gap="lg">
        <Stack gap="sm">
          <Text fw={600} fz="sm" c="dimmed">
            Bucket metadata
          </Text>
          <FileInfoRow label="Bucket name" value={bucket.name} />
          <FileInfoRow
            label="Bucket ID"
            value={bucket.bucketId}
            copyable
            truncate
          />
          <FileInfoRow
            label="Access"
            value={bucket.isPublic ? 'Public' : 'Private'}
          />
          <FileInfoRow label="File count" value={bucket.fileCount} />
          <FileInfoRow label="Total size" value={formattedSize} />
          <FileInfoRow
            label="Value Prop ID"
            value={bucket.valuePropId}
            copyable
            truncate
          />
          <FileInfoRow
            label="Root path"
            value={bucket.root}
            copyable
            truncate
          />
        </Stack>
      </Stack>
      <Group justify="flex-end" mt="xl">
        <TransparentButton size="sm" onClick={close}>
          Close
        </TransparentButton>
      </Group>
    </>
  );
}
