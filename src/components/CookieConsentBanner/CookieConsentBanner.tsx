'use client';

import { useMounted } from '@mantine/hooks';
import { useEffect } from 'react';
import { openCookieConsentModal } from '@/components/modals/CookieConsentModal';
import { useCookiesAccepted } from '@/state/cookies';

export function CookieConsentBanner() {
  const { isCookieAccepted } = useCookiesAccepted();
  const isMounted = useMounted();

  useEffect(() => {
    if (isCookieAccepted === undefined && isMounted) {
      openCookieConsentModal();
    }
  }, [isCookieAccepted, isMounted]);

  return null;
}
