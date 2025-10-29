import { type Event, useAppKitEvents } from '@reown/appkit/react';
import { signOut, useSession } from 'next-auth/react';
import { useEffect, useEffectEvent } from 'react';
import {
  useMspAuthDisconnect,
  useMspAuthToken,
} from '@/state/mspAuth/mspAuth.hooks';

export function useAuthDisconnect() {
  const { data } = useAppKitEvents();
  const mspAuthDisconnect = useMspAuthDisconnect();
  const token = useMspAuthToken();
  const { data: session } = useSession();

  const onDisconnect = useEffectEvent((eventData: Event | null) => {
    if (eventData?.event === 'DISCONNECT_SUCCESS') {
      if (token) {
        mspAuthDisconnect();
      }
      if (session?.address) {
        void signOut({ redirect: false });
      }
    }
  });

  useEffect(() => {
    onDisconnect(data);
  }, [data]);
}
