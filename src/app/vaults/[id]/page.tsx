import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { MainTitle } from '@/components/MainTitle';
import { PageAuthWrapper } from '@/components/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { VaultInfoPageContent } from '@/components/pages/vaults/VaultInfoPageContent';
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
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const title = `Vault: ${id}`;
  const isAuthenticated = await checkAuthentication();

  return (
    <PageAuthWrapper isAuthSSR={isAuthenticated}>
      <Container>
        <MainTitle
          title={title}
          tooltip={`Vault info page for the vault ${id}`}
        />
        <Suspense fallback={<PageLoader />}>
          <VaultInfoPageContent id={id} />
        </Suspense>
      </Container>
    </PageAuthWrapper>
  );
}
