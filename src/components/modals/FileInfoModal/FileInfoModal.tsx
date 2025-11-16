import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { FileInfoModalContent } from '@/components/modals/FileInfoModal/FileInfoModalContent';
import type { DappFile } from '@/services/mspService/types';
import { getIconForMimeType } from '@/utils/fileIcons';

export const fileInfoModalId = 'fileInfoModal';

const getTitle = (file: DappFile) => {
  const Icon = getIconForMimeType(file);
  return (
    <>
      <Group align="center" gap="sm" mb="xs">
        <Icon size={24} />
        <Text fw={700} fz="lg">
          {file.name}
        </Text>
      </Group>
      <Text>Asset Information</Text>
    </>
  );
};

export const openFileInfoModal = (bucketId: string, file: DappFile) => {
  modals.openContextModal({
    modalKey: fileInfoModalId,
    title: getTitle(file),
    size: 'lg',
    radius: 'lg',
    innerProps: {
      bucketId,
      file,
    },
  });
};

export const FileInfoModal = ({
  context,
  id,
  innerProps,
}: ContextModalProps<{ file: DappFile; bucketId: string }>) => (
  <>
    <FileInfoModalContent
      close={() => context.closeModal(id)}
      bucketId={innerProps.bucketId}
      file={innerProps.file}
    />
  </>
);
