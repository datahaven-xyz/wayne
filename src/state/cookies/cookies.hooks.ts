'use client';

import { useAtom } from 'jotai';
import { useCallback, useMemo } from 'react';
import { cookiesAcceptedAtom } from './cookies.atoms';

type UseCookiesAcceptedResult = {
  isCookieAccepted: boolean | undefined;
  setCookieAccepted: () => void;
  setCookieRejected: () => void;
};

export function useCookiesAccepted(): UseCookiesAcceptedResult {
  const [cookiesAccepted, setCookiesAccepted] = useAtom(cookiesAcceptedAtom);

  const setCookieAccepted = useCallback((): void => {
    const date = new Date();
    date.setMonth(date.getMonth() + 12);
    setCookiesAccepted(date.toISOString());
  }, [setCookiesAccepted]);

  const setCookieRejected = useCallback((): void => {
    setCookiesAccepted(false);
  }, [setCookiesAccepted]);

  const isCookieAccepted = useMemo(() => {
    if (cookiesAccepted === false) return false;

    if (cookiesAccepted) {
      const isDateInFuture = new Date(cookiesAccepted) > new Date();
      return isDateInFuture ? true : undefined;
    }

    return undefined;
  }, [cookiesAccepted]);

  return {
    isCookieAccepted,
    setCookieAccepted,
    setCookieRejected,
  };
}
