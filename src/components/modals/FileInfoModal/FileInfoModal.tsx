import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import type { FileEntry } from '@storagehub-sdk/msp-client';
import { FileInfoModalContent } from '@/components/modals/FileInfoModal/FileInfoModalContent';
import { getIconForMimeType } from '@/utils/fileIcons';

export const fileInfoModalId = 'fileInfoModal';

const getTitle = (fileInfo: FileEntry) => {
  const Icon = getIconForMimeType(fileInfo.type);
  return (
    <>
      <Group align="center" gap="sm" mb="xs">
        <Icon size={24} />
        <Text fw={700} fz="lg">
          {fileInfo.name}
        </Text>
      </Group>
      <Text>Asset Information</Text>
    </>
  );
};

export const openFileInfoModal = (fileInfo: FileEntry) => {
  modals.openContextModal({
    modal: fileInfoModalId,
    title: getTitle(fileInfo),
    size: 'lg',
    radius: 'lg',
    innerProps: {
      fileInfo,
    },
  });
};

export const FileInfoModal = ({
  context,
  id,
  innerProps,
}: ContextModalProps<{ fileInfo: FileEntry }>) => (
  <>
    <FileInfoModalContent
      close={() => context.closeModal(id)}
      fileInfo={innerProps.fileInfo}
    />
  </>
);
