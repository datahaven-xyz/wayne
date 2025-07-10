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

export const metadata: Metadata = {
  title: 'DataHaven Storage Dapp',
  description: 'DataHaven Storage Dapp',
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [headersObj] = await Promise.all([headers()]);

  const nonce = headersObj.get('x-nonce') ?? undefined;
  const cookies = headersObj.get('cookie');

  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript
          nonce={nonce}
          suppressHydrationWarning
          defaultColorScheme="light"
        />
      </head>
      <body className={GeistSans.className}>
        <MantineProvider>
          <SessionProvider>
            <ReownWagmiProvider cookies={cookies}>
              <Suspense
                fallback={
                  <Center mih={'100vh'}>
                    <Loader size={50} />
                  </Center>
                }
              >
                <AppShell>{children}</AppShell>
              </Suspense>
            </ReownWagmiProvider>
          </SessionProvider>
        </MantineProvider>
      </body>
    </html>
  );
}
