import { useAppKitEvents } from '@reown/appkit/react';
import { signOut } from 'next-auth/react';
import { useEffect } from 'react';
import {
  useMspAuthDisconnect,
  useMspAuthToken,
} from '@/state/mspAuth/mspAuth.hooks';

export function useAuthDisconnect() {
  const { data } = useAppKitEvents();
  const mspAuthDisconnect = useMspAuthDisconnect();
  const token = useMspAuthToken();

  useEffect(() => {
    if (data?.event === 'DISCONNECT_SUCCESS') {
      if (token) {
        mspAuthDisconnect();
      }
      void signOut({ redirect: false });
    }
  }, [data?.event, token, mspAuthDisconnect]);
}
