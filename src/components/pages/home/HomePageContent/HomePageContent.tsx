'use client';

import type { JSX } from 'react';
import { Overview } from '@/components/pages/home/Overview';
import { SignInPage } from '@/components/pages/home/SignInPage';
import { useIsAuth } from '@/hooks/auth/useIsAuth';

type Props = {
  isAuthSSR: boolean;
};

export const HomePageContent = ({ isAuthSSR }: Props): JSX.Element => {
  const isAuthClient = useIsAuth();
  const isUserAuthenticated = isAuthSSR || isAuthClient;

  if (!isUserAuthenticated) {
    return <SignInPage />;
  }

  return <Overview />;
};
