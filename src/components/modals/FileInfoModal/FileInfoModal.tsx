import { type ContextModalProps, modals } from '@mantine/modals';
import type { File } from '@storagehub-sdk/msp-client';
import { FileInfoModalContent } from '@/components/modals/FileInfoModal/FileInfoModalContent';
import type { VaultFile } from '@/components/pages/vaults/vaults.types';

export const fileInfoModalId = 'fileInfoModal';

export const openFileInfoModal = (fileInfo: File) => {
  modals.openContextModal({
    modal: fileInfoModalId,
    title: fileInfo.name,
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
