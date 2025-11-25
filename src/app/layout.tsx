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
import { Suspense } from 'react';
import { CookieConsentBanner } from '@/components/CookieConsentBanner';
import { GoogleAnalyticsProvider } from '@/components/providers/GoogleAnalyticsProvider';
import { MantineProvider } from '@/components/providers/MantineProvider';
import { ModalsProvider } from '@/components/providers/ModalsProvider';
import { ReownWagmiProvider } from '@/components/providers/ReownWagmiProvider';
import { DAPP_NAME } from '@/config/config.constants';

export const metadata: Metadata = {
  title: DAPP_NAME,
  description: DAPP_NAME,
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
};

export default async function RootLayout(props: LayoutProps<'/'>) {
  const headersObj = await headers();
  const nonce = headersObj.get('x-nonce') ?? undefined;
  const cookies = headersObj.get('cookie');

  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript
          nonce={nonce}
          suppressHydrationWarning
          defaultColorScheme="auto"
        />
      </head>
      <body className={GeistSans.className}>
        <GoogleAnalyticsProvider>
          <MantineProvider>
            <ReownWagmiProvider cookies={cookies}>
              <ModalsProvider>
                <CookieConsentBanner />
                <Suspense
                  fallback={
                    <Center mih={'100vh'}>
                      <Loader size={50} />
                    </Center>
                  }
                >
                  {props.children}
                </Suspense>
              </ModalsProvider>
            </ReownWagmiProvider>
          </MantineProvider>
        </GoogleAnalyticsProvider>
      </body>
    </html>
  );
}
