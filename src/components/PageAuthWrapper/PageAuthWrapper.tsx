'use client';

import type { JSX } from 'react';
import { SignInPage } from '@/components/pages/home/SignInPage';
import { useIsAuth } from '@/hooks/auth/useIsAuth';

type Props = {
  isAuthSSR: boolean;
  children: React.ReactNode;
};

export const PageAuthWrapper = ({
  isAuthSSR,
  children,
}: Props): JSX.Element => {
  const isAuthClient = useIsAuth(isAuthSSR);
  const isUserAuthenticated = isAuthSSR || isAuthClient;

  if (!isUserAuthenticated) {
    return <SignInPage />;
  }

  return <>{children}</>;
};
