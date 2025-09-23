'use client';

import { IconPlus } from '@tabler/icons-react';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { useDappNotifications } from '@/hooks/notifications/useNotifications';

export const CreateVaultButton = (): JSX.Element => {
  const { showNotification } = useDappNotifications();

  // TODO: add modal

  return (
    <ActionButton
      rightSection={<IconPlus />}
      onClick={() =>
        showNotification({
          title: 'Not Implemented',
          message: 'Vault creation is not implemented yet',
          color: 'red',
        })
      }
    >
      Create Vault
    </ActionButton>
  );
};
