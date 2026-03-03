import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { FileInfoModalContent } from '@/components/modals/FileInfoModal/FileInfoModalContent';
import type { DappFile } from '@/services/mspService/types';
import type { HexString } from '@/types/hex';
import { getIconForMimeType } from '@/utils/fileIcons';

export const fileInfoModalId = 'fileInfoModal';

const getTitle = (file: DappFile) => {
  const Icon = getIconForMimeType(file);
  return (
    <Group align="center" gap="sm" wrap="nowrap">
      <Icon size={24} />
      <Text fw={700} fz="lg" truncate>
        {file.name}
      </Text>
    </Group>
  );
};

export const openFileInfoModal = (bucketId: HexString, file: DappFile) => {
  modals.openContextModal({
    modal: fileInfoModalId,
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
}: ContextModalProps<{ file: DappFile; bucketId: HexString }>) => (
  <>
    <FileInfoModalContent
      close={() => context.closeModal(id)}
      bucketId={innerProps.bucketId}
      file={innerProps.file}
    />
  </>
);
