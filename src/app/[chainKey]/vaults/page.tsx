import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { MainTitle } from '@/components/MainTitle';
import { PageAuthWrapper } from '@/components/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { VaultsPageContent } from '@/components/pages/vaults/VaultsPageContent';
import type { ChainKey } from '@/config/config.constants';
import { checkAuthentication } from '@/utils/auth';

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Vaults';
  const description = 'Vaults';

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function VaultsPage(
  props: PageProps<'/[chainKey]/vaults'>,
) {
  const { chainKey } = await props.params;
  const isAuthenticated = await checkAuthentication(chainKey as ChainKey);

  return (
    <PageAuthWrapper isAuthSSR={isAuthenticated}>
      <Container>
        <MainTitle title="Vaults" tooltip="Vaults" />
        <Suspense fallback={<PageLoader />}>
          <VaultsPageContent />
        </Suspense>
      </Container>
    </PageAuthWrapper>
  );
}
