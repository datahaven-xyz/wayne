import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { FileInfoModalContent } from '@/components/modals/FileInfoModal/FileInfoModalContent';
import type { DappFile } from '@/services/mspService/files.mapper';
import { getIconForMimeType } from '@/utils/fileIcons';

export const fileInfoModalId = 'fileInfoModal';

const getTitle = (fileInfo: DappFile) => {
  const Icon = getIconForMimeType(fileInfo);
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

export const openFileInfoModal = (fileInfo: DappFile) => {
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
}: ContextModalProps<{ fileInfo: DappFile }>) => (
  <>
    <FileInfoModalContent
      close={() => context.closeModal(id)}
      fileInfo={innerProps.fileInfo}
    />
  </>
);
