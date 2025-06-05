'use client';

import { ActionButton } from '@/components/ActionButton';
import { useDappNotifications } from '@/hooks/notifications/useNotifications';
import { IconPlus } from '@tabler/icons-react';
import type { JSX } from 'react';

export const CreateVaultButton = (): JSX.Element => {
  const { showNotification } = useDappNotifications();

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
