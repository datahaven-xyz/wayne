import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { MainTitle } from '@/components/MainTitle';
import { PageAuthWrapper } from '@/components/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { BucketsPageContent } from '@/components/pages/bucket/BucketsPageContent';
import type { ChainKey } from '@/config/config.constants';
import { checkAuthentication } from '@/server/utils/auth';

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Buckets';
  const description = 'Buckets';

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function BucketsPage(
  props: PageProps<'/[chainKey]/buckets'>,
) {
  const { chainKey } = await props.params;
  const isAuthenticated = await checkAuthentication(chainKey as ChainKey);

  return (
    <PageAuthWrapper isAuthSSR={isAuthenticated}>
      <Container>
        <MainTitle visibleFrom="sm" title="Buckets" tooltip="Buckets" />
        <Suspense fallback={<PageLoader />}>
          <BucketsPageContent />
        </Suspense>
      </Container>
    </PageAuthWrapper>
  );
}
