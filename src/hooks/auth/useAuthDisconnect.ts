import { useAppKitEvents } from '@reown/appkit/react';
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
  if (data.event === 'DISCONNECT_SUCCESS' && token) {
    mspAuthDisconnect();
  }
}
