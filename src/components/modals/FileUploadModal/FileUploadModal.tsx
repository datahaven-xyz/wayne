import { Group, ScrollArea, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { IconUpload } from '@tabler/icons-react';
import {
  FileUploadModalContent,
  type FileUploadModalContentProps,
} from '@/components/modals/FileUploadModal/FileUploadModalContent';
import type { DappBucket } from '@/services/mspService/types';

export const fileUploadModalId = 'fileUploadModal';

const getTitle = () => {
  return (
    <Group align="center" gap="sm" mb="xs">
      <IconUpload size={24} />
      <Text fw={700} fz="lg">
        File Upload
      </Text>
    </Group>
  );
};

export const openFileUploadModal = (
  currentPathInBucket: string | undefined,
  bucket: DappBucket,
) => {
  modals.openContextModal({
    modal: fileUploadModalId,
    title: getTitle(),
    size: 'lg',
    radius: 'lg',
    innerProps: {
      currentPathInBucket,
      bucket,
    },
    closeOnClickOutside: false,
  });
};

export const FileUploadModal = ({
  context,
  id,
  innerProps,
}: ContextModalProps<FileUploadModalContentProps>) => (
  <ScrollArea.Autosize mah="75vh" type="scroll">
    <FileUploadModalContent
      close={() => context.closeModal(id)}
      currentPathInBucket={innerProps.currentPathInBucket}
      bucket={innerProps.bucket}
    />
  </ScrollArea.Autosize>
);
