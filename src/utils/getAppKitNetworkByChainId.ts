import type { AppKitNetwork } from '@reown/appkit/networks';
import { reownNetworks } from '@/config/reownWagmiConfig';

// ts-unused-exports:disable-next-line
export function getAppKitNetworkByChainId(
  chainId: number | string,
): AppKitNetwork | undefined {
  return reownNetworks.find((chain) => chain.id === chainId);
}
