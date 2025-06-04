import { MainTitle } from '@/components/MainTitle';
import { PageLoader } from '@/components/PageLoader';
import { VaultsPageContent } from '@/components/pages/vaults/VaultsPageContent';
import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';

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

export default async function VaultsPage() {
  return (
    <Container>
      <MainTitle title="Vaults" tooltip="Vaults" />
      <Suspense fallback={<PageLoader />}>
        <VaultsPageContent />
      </Suspense>
    </Container>
  );
}
