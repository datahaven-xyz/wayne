'use client';

import { mspSiweConfig } from '@/config/mspReownSiweConfig';
import {
  projectId,
  reownNetworks,
  wagmiAdapter,
} from '@/config/reownWagmiConfig';
import { env } from '@/env';
import { createAppKit } from '@reown/appkit/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { type Config, WagmiProvider, cookieToInitialState } from 'wagmi';

const queryClient = new QueryClient();

const metadata = {
  name: 'DataHaven Storage Dapp',
  description: 'DataHaven Storage Dapp',
  url: env.NEXT_PUBLIC_REOWN_PROJECT_URL,
  icons: ['https://avatars.githubusercontent.com/u/179229932'],
};

// Create the modal
const modal = createAppKit({
  adapters: [wagmiAdapter],
  projectId,
  networks: reownNetworks,
  metadata,
  themeMode: 'light',
  // siweConfig: siweConfig, // TODO: no sure if we need this. Maybe we need to use MSP Auth instead.
  siweConfig: mspSiweConfig,
});

export function ReownWagmiProvider({
  children,
  cookies,
}: { children: ReactNode; cookies: string | null }) {
  const initialState = cookieToInitialState(
    wagmiAdapter.wagmiConfig as Config,
    cookies,
  );

  return (
    <WagmiProvider
      config={wagmiAdapter.wagmiConfig as Config}
      initialState={initialState}
    >
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  );
}
