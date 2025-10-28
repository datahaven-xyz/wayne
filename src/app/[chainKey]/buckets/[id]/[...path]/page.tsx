import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageAuthWrapper } from '@/components/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { BucketInfoPageContent } from '@/components/pages/bucket/BucketInfoPageContent';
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

export default async function BucketPathInfoPage(
  props: PageProps<'/[chainKey]/buckets/[id]/[...path]'>,
) {
  const { chainKey, id, path } = await props.params;
  const isAuthenticated = await checkAuthentication(chainKey as ChainKey);

  return (
    <PageAuthWrapper isAuthSSR={isAuthenticated}>
      <Container>
        <Suspense fallback={<PageLoader />}>
          <BucketInfoPageContent id={id} splittedPath={path} />
        </Suspense>
      </Container>
    </PageAuthWrapper>
  );
}
