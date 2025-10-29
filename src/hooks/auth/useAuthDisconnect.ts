import { type Event, useAppKitEvents } from '@reown/appkit/react';
import { signOut } from 'next-auth/react';
import { useEffect, useEffectEvent } from 'react';

export function useAuthDisconnect() {
  const { data } = useAppKitEvents();

  const onDisconnect = useEffectEvent((eventData: Event | null) => {
    if (eventData?.event === 'DISCONNECT_SUCCESS') {
      void signOut({ redirect: false });
    }
  });

  useEffect(() => {
    onDisconnect(data);
  }, [data]);
}
