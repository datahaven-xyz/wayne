import { Container, Text } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageAuthWrapper } from '@/components/PageAuthWrapper/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { Overview } from '@/components/pages/home/Overview';
import { auth } from '@/server/auth';
import { checkAuthentication } from '@/utils/auth';

const pageTitle = 'Home';

export async function generateMetadata(): Promise<Metadata> {
  const title = pageTitle;
  const description = pageTitle;

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function Home() {
  const isAuthenticated = await checkAuthentication();
  const session = await auth();

  return (
    <PageAuthWrapper isAuthSSR={isAuthenticated}>
      <Container>
        <Suspense fallback={<PageLoader />}>
          <Text>Token from Session on SSR: {session?.mspToken}</Text>
          <Overview />
        </Suspense>
      </Container>
    </PageAuthWrapper>
  );
}
