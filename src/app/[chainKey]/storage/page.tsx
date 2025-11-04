import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { MainTitle } from '@/components/MainTitle';
import { PageAuthWrapper } from '@/components/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { StoragePageContent } from '@/components/pages/storage/StoragePageContent';
import type { ChainKey } from '@/config/config.constants';
import { checkAuthentication } from '@/server/utils/auth';

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Storage';
  const description = 'Storage';

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function StoragePage(
  props: PageProps<'/[chainKey]/storage'>,
) {
  const { chainKey } = await props.params;
  const isAuthenticated = await checkAuthentication(chainKey as ChainKey);
  return (
    <PageAuthWrapper isAuthSSR={isAuthenticated}>
      <Container>
        <MainTitle title="Storage" />
        <Suspense fallback={<PageLoader />}>
          <StoragePageContent />
        </Suspense>
      </Container>
    </PageAuthWrapper>
  );
}
