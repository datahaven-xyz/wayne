'use client';

import { useMantineTheme } from '@mantine/core';
import { createAppKit } from '@reown/appkit/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { type Config, cookieToInitialState, WagmiProvider } from 'wagmi';
import { siweConfig } from '@/config/reownSIWEConfig';
import {
  projectId,
  reownNetworks,
  wagmiAdapter,
} from '@/config/reownWagmiConfig';
import { env } from '@/env';
import { defaultTheme } from '@/state/theme/theme.atoms';
import { useSelectedTheme } from '@/state/theme/theme.hooks';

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
  themeMode: defaultTheme,
  siweConfig: siweConfig,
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

  const theme = useMantineTheme();

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ ReownWagmiProvider.tsx:51 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* theme = ');
  console.log(theme);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  const themeKey = useSelectedTheme();
  // modal.setThemeMode(theme.);

  return (
    <WagmiProvider
      config={wagmiAdapter.wagmiConfig as Config}
      initialState={initialState}
    >
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  );
}
