import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageAuthWrapper } from '@/components/PageAuthWrapper/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { Overview } from '@/components/pages/home/Overview';
import type { ChainKey } from '@/config/config.constants';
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

export default async function Home({
  params,
}: {
  params: Promise<{ chainKey: ChainKey }>;
}) {
  const { chainKey } = await params;
  const isAuthenticated = await checkAuthentication(chainKey);

  return (
    <PageAuthWrapper isAuthSSR={isAuthenticated}>
      <Container>
        <Suspense fallback={<PageLoader />}>
          <Overview />
        </Suspense>
      </Container>
    </PageAuthWrapper>
  );
}
