import { FileInfoModalContent } from '@/components/modals/FileInfoModal/FileInfoModalContent';
import type { VaultFile } from '@/components/pages/vaults/vaults.types';
import { getIconForMimeType } from '@/utils/fileIcons';
import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';

export const fileInfoModalId = 'fileInfoModal';

const getTitle = (fileInfo: VaultFile) => {
  const Icon = getIconForMimeType(fileInfo.mimeType);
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

export const openFileInfoModal = (fileInfo: VaultFile) => {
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
}: ContextModalProps<{ fileInfo: VaultFile }>) => (
  <>
    <FileInfoModalContent
      close={() => context.closeModal(id)}
      fileInfo={innerProps.fileInfo}
    />
  </>
);
