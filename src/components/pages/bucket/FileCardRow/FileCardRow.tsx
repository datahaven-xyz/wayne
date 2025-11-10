import { Box, Card, Divider, Group, rem, Stack, Text } from '@mantine/core';
import { IconFolder, IconFolderExclamation } from '@tabler/icons-react';
import { usePathname, useRouter } from 'next/navigation';
import type { JSX } from 'react';
import { FileStatus } from '@/components/FileStatus';
import { openFileInfoModal } from '@/components/modals/FileInfoModal';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
import { FileRowActionIcon } from '@/components/pages/bucket/FileRowActionIcon';
import {
  type DappFile,
  type DappFilesAndVirtualFolders,
  isFolder,
  isPendingFile,
  isVirtualFolder,
} from '@/services/mspService/types';
import { ellipsis } from '@/utils/address';
import { getIconForMimeType } from '@/utils/fileIcons';
import { formatFileSize } from '@/utils/fileSize/fileSize';

type Props = {
  file: DappFilesAndVirtualFolders;
  index: number;
  bucketId: string;
};

const getIcon = (file: DappFilesAndVirtualFolders, size: number | string) => {
  if (isFolder(file)) {
    return (
      <IconFolder
        size={size}
        stroke={1.5}
        color="var(--mantine-primary-color-9)"
      />
    );
  }

  if (isVirtualFolder(file)) {
    return (
      <IconFolderExclamation
        size={size}
        stroke={1.5}
        color="var(--mantine-color-dhBlue-6)"
      />
    );
  }

  const Icon = getIconForMimeType(file as DappFile);
  return <Icon size={size} stroke={1.5} />;
};

export const FileCardRow = ({ file, index, bucketId }: Props): JSX.Element => {
  const icon = getIcon(file, ICON_SIZE_TABLE ?? 20);
  const router = useRouter();
  const pathName = usePathname();
  const isSomeFolder = isFolder(file) || isVirtualFolder(file);

  const handleClick = () => {
    if (isSomeFolder) {
      router.push(`${pathName}/${file.name}`);
      return;
    }
    openFileInfoModal(bucketId, file as DappFile);
  };

  const pendingFile = isPendingFile(file);
  const sizeLabel =
    isSomeFolder || pendingFile
      ? ''
      : formatFileSize((file as DappFile).sizeBytes);
  const statusEl =
    'status' in file ? <FileStatus status={file.status} /> : null;
  const cid = isSomeFolder ? '' : ellipsis((file as DappFile).fileKey, 7, 7);

  return (
    <Card
      withBorder
      radius="lg"
      p="md"
      onClick={handleClick}
      style={{
        textAlign: 'left',
        wordBreak: 'break-all',
        cursor: 'pointer',
        opacity: pendingFile ? 0.8 : 1,
      }}
      aria-label={`Open ${file.name}`}
      data-index={index}
      w={'100%'}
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
              {!isSomeFolder && sizeLabel && (
                <Text size="sm" c="dimmed">
                  {sizeLabel}
                </Text>
              )}
            </Group>
          </Stack>
        </Group>

        {!isSomeFolder && (
          <Box
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            style={{ marginLeft: rem(4) }}
          >
            <FileRowActionIcon file={file as DappFile} bucketId={bucketId} />
          </Box>
        )}
      </Group>

      {!isSomeFolder && cid && (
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
};
