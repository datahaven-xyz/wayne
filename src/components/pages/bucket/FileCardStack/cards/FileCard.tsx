import { Box, Card, Divider, Group, rem, Stack, Text } from '@mantine/core';
import type { JSX } from 'react';
import { CopyIcon } from '@/components/CopyIcon';
import { FileStatus } from '@/components/FileStatus';
import { openFileInfoModal } from '@/components/modals/FileInfoModal';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
import { FileRowActionIcon } from '@/components/pages/bucket/FileRowActionIcon';
import { TruncatedText } from '@/components/TruncatedText';
import type { DappFile } from '@/services/mspService/types';
import { formatDate } from '@/utils/date/date';
import { getIconForMimeType } from '@/utils/fileIcons';
import { formatFileSize } from '@/utils/fileSize/fileSize';

type Props = {
  file: DappFile;
  index: number;
  bucketId: string;
};

export function FileCard({ file, index, bucketId }: Props): JSX.Element {
  const Icon = getIconForMimeType(file);
  const icon = <Icon size={ICON_SIZE_TABLE ?? 20} stroke={1.5} />;

  const handleClick = () => openFileInfoModal(bucketId, file);

  const sizeLabel = formatFileSize(file.sizeBytes);
  const statusEl =
    'status' in file ? <FileStatus status={file.status} /> : null;
  const uploadedLabel = formatDate(file.uploadedAt);

  return (
    <Card
      withBorder
      radius="lg"
      p="md"
      onClick={handleClick}
      style={{ textAlign: 'left', cursor: 'pointer' }}
      aria-label={`Open ${file.name}`}
      data-index={index}
      w="100%"
    >
      <Stack gap="sm">
        <Group justify="space-between" wrap="nowrap" align="flex-start">
          <Group gap="sm" wrap="nowrap" align="center" style={{ minWidth: 0 }}>
            {icon}
            <Stack gap={4} miw={0}>
              <TruncatedText
                text={file.name}
                textProps={{ fw: 600 }}
                tooltipProps={{ withArrow: true }}
              />
              <Group gap="xs" wrap="wrap" align="center">
                <Text size="xs" c="dimmed">
                  Status
                </Text>
                {statusEl}
              </Group>
            </Stack>
          </Group>

          <Box
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            style={{ marginLeft: rem(4) }}
          >
            <FileRowActionIcon file={file} bucketId={bucketId} />
          </Box>
        </Group>

        <Divider my="sm" />

        <Stack gap="sm">
          <Group justify="space-between" wrap="wrap" gap="lg">
            <Stack gap={2} miw={0}>
              <Text size="xs" c="dimmed">
                Uploaded
              </Text>
              <Text size="sm">{uploadedLabel}</Text>
            </Stack>
            <Stack gap={2} miw={0}>
              <Text size="xs" c="dimmed">
                Size
              </Text>
              <Text size="sm">{sizeLabel}</Text>
            </Stack>
          </Group>

          <Stack gap={4} miw={0}>
            <Text size="xs" c="dimmed">
              CID
            </Text>
            <Group
              gap="xs"
              wrap="nowrap"
              align="center"
              style={{ minWidth: 0 }}
            >
              <TruncatedText
                text={file.fileKey}
                textProps={{ size: 'xs', ff: 'mono' }}
                tooltipProps={{ withArrow: true }}
              />
              <Box
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
              >
                <CopyIcon value={file.fileKey} size={16} />
              </Box>
            </Group>
          </Stack>
        </Stack>
      </Stack>
    </Card>
  );
}
