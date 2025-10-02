import { useAppKitEvents } from '@reown/appkit/react';
import { signOut, useSession } from 'next-auth/react';
import { useEffect } from 'react';
import { useChainConfig } from '@/hooks/useChainConfig';
import {
  useMspAuthDisconnect,
  useMspAuthToken,
} from '@/state/mspAuth/mspAuth.hooks';

export function useAuthDisconnect() {
  const { key } = useChainConfig();
  const { data } = useAppKitEvents();
  const mspAuthDisconnect = useMspAuthDisconnect(key);
  const token = useMspAuthToken(key);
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
