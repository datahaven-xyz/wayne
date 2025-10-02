import { useAppKitEvents } from '@reown/appkit/react';
import { signOut, useSession } from 'next-auth/react';
import { useEffect } from 'react';
import {
  useMspAuthDisconnect,
  useMspAuthToken,
} from '@/state/mspAuth/mspAuth.hooks';

export function useAuthDisconnect() {
  const { data } = useAppKitEvents();
  const mspAuthDisconnect = useMspAuthDisconnect();
  const token = useMspAuthToken();
  const { data: session } = useSession();

  useEffect(() => {
    if (data?.event === 'DISCONNECT_SUCCESS') {
      if (token) {
        mspAuthDisconnect();
      }
      if (session?.address) {
        void signOut({ redirect: false });
      }
    }
  }, [data?.event, token, mspAuthDisconnect, session?.address]);
}
