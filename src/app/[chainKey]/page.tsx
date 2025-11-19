import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageAuthWrapper } from '@/components/PageAuthWrapper/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { Overview } from '@/components/pages/home/Overview';
import type { ChainKey } from '@/config/config.constants';
import { checkAuthentication } from '@/server/utils/auth';

const pageTitle = 'DataHaven Wayne app';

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

export default async function Home(props: PageProps<'/[chainKey]'>) {
  const { chainKey } = await props.params;
  const isAuthenticated = await checkAuthentication(chainKey as ChainKey);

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
