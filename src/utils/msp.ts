import type { DappMspInfo } from '@/services/mspService/types';

export function parsePeerIDsFromMspInfo(info: DappMspInfo): string[] {
  return info.multiaddresses.map((multiaddress) => {
    const parts = multiaddress.split('/');
    return parts[parts.length - 1];
  });
}
