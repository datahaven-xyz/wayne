import '@mantine/charts/styles.css';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import '@mantine/nprogress/styles.css';
import '@mantine/dropzone/styles.css';
import '@mantine/dates/styles.css';
import '@/styles/globals.css';

import {
  Center,
  ColorSchemeScript,
  Loader,
  mantineHtmlProps,
} from '@mantine/core';
import { GeistSans } from 'geist/font/sans';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { SessionProvider } from 'next-auth/react';
import { Suspense } from 'react';
import { AppShell } from '@/components/AppShell';
import { MantineProvider } from '@/components/providers/MantineProvider';
import { ReownWagmiProvider } from '@/components/providers/ReownWagmiProvider';
import { defaultTheme } from '@/theme/theme.constants';
import { checkAuthentication } from '@/utils/auth';

export const metadata: Metadata = {
  title: 'DataHaven Storage Dapp',
  description: 'DataHaven Storage Dapp',
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [headersObj, isAuthenticated] = await Promise.all([
    headers(),
    checkAuthentication(),
  ]);

  const nonce = headersObj.get('x-nonce') ?? undefined;
  const cookies = headersObj.get('cookie');

  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript
          nonce={nonce}
          suppressHydrationWarning
          defaultColorScheme={defaultTheme}
        />
      </head>
      <body className={GeistSans.className}>
        <SessionProvider>
          <MantineProvider>
            <ReownWagmiProvider cookies={cookies}>
              <Suspense
                fallback={
                  <Center mih={'100vh'}>
                    <Loader size={50} />
                  </Center>
                }
              >
                <AppShell isAuthenticated={isAuthenticated}>
                  {children}
                </AppShell>
              </Suspense>
            </ReownWagmiProvider>
          </MantineProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
