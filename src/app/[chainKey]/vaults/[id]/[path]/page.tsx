import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageAuthWrapper } from '@/components/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { VaultInfoPageContent } from '@/components/pages/vaults/VaultInfoPageContent';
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

export default async function VaultsInfoPage({
  params,
}: {
  params: Promise<{ chainKey: ChainKey; id: string; path: string }>;
}) {
  const { id, path, chainKey } = await params;
  const isAuthenticated = await checkAuthentication(chainKey);

  return (
    <PageAuthWrapper isAuthSSR={isAuthenticated}>
      <Container>
        <Suspense fallback={<PageLoader />}>
          <VaultInfoPageContent id={id} path={path} />
        </Suspense>
      </Container>
    </PageAuthWrapper>
  );
}
