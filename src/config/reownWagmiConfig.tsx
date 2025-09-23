import type { AppKitNetwork } from '@reown/appkit/networks';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import { cookieStorage, createStorage } from 'wagmi';
import { reownChains } from '@/config/config';
import { env } from '@/env';

// Get projectId from https://cloud.reown.com
export const projectId = env.NEXT_PUBLIC_REOWN_PROJECT_ID;

export const reownNetworks: [AppKitNetwork, ...AppKitNetwork[]] = [
  ...(reownChains.values() as unknown as [AppKitNetwork, ...AppKitNetwork[]]),
];

export const reownNetworkIDs = [
  ...reownNetworks.map((network) => Number(network.id)),
];

//Set up the Wagmi Adapter (Config)
export const wagmiAdapter = new WagmiAdapter({
  storage: createStorage({
    storage: cookieStorage,
  }),
  ssr: true,
  projectId,
  networks: reownNetworks,
});
