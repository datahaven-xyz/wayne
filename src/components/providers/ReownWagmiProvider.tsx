'use client';

import { siweConfig } from '@/config/reownSIWEConfig';
import {
  projectId,
  reownNetworks,
  wagmiAdapter,
} from '@/config/reownWagmiConfig';
import { createAppKit } from '@reown/appkit/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { type Config, WagmiProvider, cookieToInitialState } from 'wagmi';

const queryClient = new QueryClient();

const metadata = {
  name: 'DataHaven Storage Dapp',
  description: 'DataHaven Storage Dapp',
  url: 'https://appkitexampleapp.com', // origin must match your domain & subdomain
  icons: ['https://avatars.githubusercontent.com/u/179229932'],
};

// Create the modal
const modal = createAppKit({
  adapters: [wagmiAdapter],
  projectId,
  networks: reownNetworks,
  metadata: metadata,
  themeVariables: {
    '--w3m-accent': '#e2cdb0',
  },
  siweConfig: siweConfig,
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
