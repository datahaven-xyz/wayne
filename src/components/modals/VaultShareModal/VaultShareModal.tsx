import { VaultShareModalContent } from '@/components/modals/VaultShareModal/VaultShareModalContent';
import type { Vault } from '@/components/pages/vaults/vaults.types';
import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { IconLink } from '@tabler/icons-react';

export const shareVaultModalId = 'shareVaultModal';

const title = (
  <Group align="center" gap="sm" mb="xs">
    <IconLink size={24} />
    <Text fw={700} fz="lg">
      Share bucket
    </Text>
  </Group>
);

export const openShareVaultModal = (vault: Vault) => {
  modals.openContextModal({
    modal: shareVaultModalId,
    title,
    size: 'lg',
    radius: 'lg',
    innerProps: {
      vault,
    },
  });
};

export const VaultShareModal = ({
  context,
  id,
  innerProps,
}: ContextModalProps<{ vault: Vault }>) => (
  <>
    <VaultShareModalContent
      close={() => context.closeModal(id)}
      vault={innerProps.vault}
    />
  </>
);
