'use client';

import { GoogleAnalytics } from '@next/third-parties/google';
import type { ReactNode } from 'react';
import { env } from 'src/env.mjs';
import { useCookiesAccepted } from '@/state/cookies';

interface Props {
  children: ReactNode;
}

const gaId = env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID;

export function GoogleAnalyticsProvider({ children }: Props) {
  const { isCookieAccepted } = useCookiesAccepted();

  return (
    <>
      {gaId && isCookieAccepted === true && <GoogleAnalytics gaId={gaId} />}
      {children}
    </>
  );
}
