import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { FilePreviewModalContent } from '@/components/modals/FilePreviewModal/FilePreviewModalContent';
import type { DappFile } from '@/services/mspService/types';
import type { HexString } from '@/types/hex';
import { getIconForMimeType } from '@/utils/fileIcons';

export const filePreviewModalId = 'filePreviewModal';

const getTitle = (file: DappFile) => {
  const Icon = getIconForMimeType(file);
  return (
    <Group align="center" gap="sm" wrap="nowrap">
      <Icon size={22} />
      <Text fw={600} fz="md" truncate>
        {file.name}
      </Text>
    </Group>
  );
};

export const openFilePreviewModal = (bucketId: HexString, file: DappFile) => {
  modals.openContextModal({
    modal: filePreviewModalId,
    title: getTitle(file),
    size: 'xl',
    radius: 'lg',
    innerProps: {
      bucketId,
      file,
    },
  });
};

export const FilePreviewModal = ({
  context,
  id,
  innerProps,
}: ContextModalProps<{ file: DappFile; bucketId: HexString }>) => (
  <FilePreviewModalContent
    close={() => context.closeModal(id)}
    bucketId={innerProps.bucketId}
    file={innerProps.file}
  />
);
