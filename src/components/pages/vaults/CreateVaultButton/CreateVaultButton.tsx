import { ActionButton } from '@/components/ActionButton';
import { IconPlus } from '@tabler/icons-react';
import type { JSX } from 'react';

export const CreateVaultButton = (): JSX.Element => {
  return <ActionButton rightSection={<IconPlus />}>Create Vault</ActionButton>;
};
