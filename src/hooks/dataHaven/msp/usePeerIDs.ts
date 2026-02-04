import { useMemo } from 'react';
import { useMspInfo } from '@/hooks/dataHaven/msp/useDhSdk';

export function usePeerIDs() {
  const { data: info, ...rest } = useMspInfo();

  const peerIDs = useMemo(
    () =>
      info?.multiaddresses.map((multiaddress) => {
        const parts = multiaddress.split('/');
        return parts[parts.length - 1];
      }),
    [info],
  );

  return {
    peerIDs: peerIDs,
    ...rest,
  };
}
