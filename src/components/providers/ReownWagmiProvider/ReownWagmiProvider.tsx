'use client';

import { createAppKit } from '@reown/appkit/react';
import { DefaultSIWX } from '@reown/appkit-siwx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { type Config, cookieToInitialState, WagmiProvider } from 'wagmi';
import { AutoSwitchChain } from '@/components/AutoSwitchChain';
import { getChainConfig } from '@/config/chains.config';
import { ChainKey, DAPP_NAME } from '@/config/config.constants';
import {
  projectId,
  reownNetworks,
  wagmiAdapter,
} from '@/config/reownWagmiConfig';
import { env } from '@/env.mjs';
import { useIsDark } from '@/hooks/theme/useIsDark';

const queryClient = new QueryClient();

const metadata = {
  name: DAPP_NAME,
  description: DAPP_NAME,
  url: env.NEXT_PUBLIC_REOWN_PROJECT_URL,
  icons: [`${env.NEXT_PUBLIC_REOWN_PROJECT_URL}/images/icon-moose-orange.png`],
};

// Create the modal
const modal = createAppKit({
  defaultNetwork: reownNetworks[0],
  adapters: [wagmiAdapter],
  projectId,
  networks: reownNetworks,
  metadata,
  themeMode: 'light',
  // siwx: createMspSIWXConfig(),
  siwx: new DefaultSIWX(),
  themeVariables: {
    '--w3m-z-index': 100000,
  },
  features: {
    analytics: true,
    email: true,
    // socials: false,
    swaps: false,
    onramp: false,
  },
  customRpcUrls: {
    'eip155:55931': [{ url: 'da' }],
  },

  chainImages: {
    [getChainConfig(ChainKey.TESTNET).id]:
      '/images/chains/dh-testnet-logo-white-bg.png',
    // [getChainConfig(ChainKey.MAINNET).id]: '/images/chains/dh-chain-logo.png',
  },
});

export function ReownWagmiProvider({
  children,
  cookies,
}: {
  children: ReactNode;
  cookies: string | null;
}) {
  const initialState = cookieToInitialState(
    wagmiAdapter.wagmiConfig as Config,
    cookies,
  );

  const isDark = useIsDark();
  modal.setThemeMode(isDark ? 'dark' : 'light');

  return (
    <WagmiProvider
      config={wagmiAdapter.wagmiConfig as Config}
      initialState={initialState}
    >
      <QueryClientProvider client={queryClient}>
        <AutoSwitchChain>{children}</AutoSwitchChain>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
