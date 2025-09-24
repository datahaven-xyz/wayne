import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { IconLink } from '@tabler/icons-react';
import { VaultShareModalContent } from '@/components/modals/VaultShareModal/VaultShareModalContent';
import type { Bucket } from '@/components/pages/bucket/bucket.types';

export const shareVaultModalId = 'shareVaultModal';

const title = (
  <Group align="center" gap="sm" mb="xs">
    <IconLink size={24} />
    <Text fw={700} fz="lg">
      Share bucket
    </Text>
  </Group>
);

export const openShareVaultModal = (bucket: Bucket) => {
  modals.openContextModal({
    modal: shareVaultModalId,
    title,
    size: 'lg',
    radius: 'lg',
    innerProps: {
      bucket,
    },
  });
};

export const VaultShareModal = ({
  context,
  id,
  innerProps,
}: ContextModalProps<{ bucket: Bucket }>) => (
  <>
    <VaultShareModalContent
      close={() => context.closeModal(id)}
      bucket={innerProps.bucket}
    />
  </>
);
