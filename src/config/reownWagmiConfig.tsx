import { env } from '@/env';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import { type AppKitNetwork, mainnet, moonbeam } from '@reown/appkit/networks';
import { cookieStorage, createStorage } from 'wagmi';

// Get projectId from https://cloud.reown.com
export const projectId = env.NEXT_PUBLIC_REOWN_PROJECT_ID;

export const reownNetworks: [AppKitNetwork, ...AppKitNetwork[]] = [
  mainnet,
  moonbeam,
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
