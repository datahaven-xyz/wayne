import { Container } from '@mantine/core';
import { Suspense } from 'react';
import { PageLoader } from '@/components/PageLoader';
import { HomePageContent } from '@/components/pages/home/HomePageContent';
import { checkAuthentication } from '@/utils/auth';

export default async function Home() {
  const isAuthenticated = await checkAuthentication();

  return (
    <Container>
      <Suspense fallback={<PageLoader />}>
        <HomePageContent isAuthSSR={isAuthenticated} />
      </Suspense>
    </Container>
  );
}
