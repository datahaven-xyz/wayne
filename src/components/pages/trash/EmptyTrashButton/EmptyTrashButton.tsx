import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { useDappNotifications } from '@/hooks/notifications/useNotifications';

export const EmptyTrashButton = (): JSX.Element => {
  const { showNotification } = useDappNotifications();

  return (
    <ActionButton
      onClick={() =>
        showNotification({
          title: 'Not Implemented',
          message: 'Emptying the trash is not implemented yet',
          color: 'red',
        })
      }
    >
      Empty Trash
    </ActionButton>
  );
};
