import { Box, Card, Divider, Group, rem, Stack, Text } from '@mantine/core';
import type { JSX } from 'react';
import { FileStatus } from '@/components/FileStatus';
import { openFileInfoModal } from '@/components/modals/FileInfoModal';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
import { FileRowActionIcon } from '@/components/pages/bucket/FileRowActionIcon';
import type { DappFile } from '@/services/mspService/types';
import type { HexString } from '@/types/hex';
import { ellipsis } from '@/utils/address';
import { getIconForMimeType } from '@/utils/fileIcons';
import { formatFileSize } from '@/utils/fileSize/fileSize';

type Props = {
  file: DappFile;
  index: number;
  bucketId: HexString;
  isReadOnly?: boolean;
};

export function FileCard({
  file,
  index,
  bucketId,
  isReadOnly = false,
}: Props): JSX.Element {
  const Icon = getIconForMimeType(file);
  const icon = <Icon size={ICON_SIZE_TABLE ?? 20} stroke={1.5} />;

  const handleClick = () => openFileInfoModal(bucketId, file);

  const sizeLabel = formatFileSize(file.sizeBytes);
  const statusEl =
    'status' in file ? <FileStatus status={file.status} /> : null;
  const cid = ellipsis(file.fileKey, 7, 7);

  return (
    <Card
      withBorder
      radius="lg"
      p="md"
      onClick={handleClick}
      style={{ textAlign: 'left', wordBreak: 'break-all', cursor: 'pointer' }}
      aria-label={`Open ${file.name}`}
      data-index={index}
      w="100%"
    >
      <Group justify="space-between" wrap="nowrap" align="flex-start">
        <Group gap="sm" wrap="nowrap" align="center">
          {icon}
          <Stack gap={2} miw={0}>
            <Text fw={600} lineClamp={1}>
              {file.name}
            </Text>
            <Group gap="xs" wrap="wrap" align="center">
              {statusEl}
              {sizeLabel && (
                <Text size="sm" c="dimmed">
                  {sizeLabel}
                </Text>
              )}
            </Group>
          </Stack>
        </Group>

        <Box
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
          style={{ marginLeft: rem(4) }}
        >
          <FileRowActionIcon
            file={file}
            bucketId={bucketId}
            isReadOnly={isReadOnly}
          />
        </Box>
      </Group>

      {cid && (
        <>
          <Divider my="sm" />
          <Stack gap={4}>
            <Text size="xs" c="dimmed">
              CID
            </Text>
            <Text size="xs" ff="mono">
              {cid}
            </Text>
          </Stack>
        </>
      )}
    </Card>
  );
}
