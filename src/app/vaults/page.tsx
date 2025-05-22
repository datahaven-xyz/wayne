import { MainTitle } from '@/components/MainTitle';
import { VaultsPageContent } from '@/components/pages/vaults/VaultsPageContent';
import { Center, Container, Loader } from '@mantine/core';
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
    <>
      <Container size={'lg'}>
        <MainTitle title="Vaults" tooltip="Vaults" />
        <Suspense
          fallback={
            <Center mih={'60vh'}>
              <Loader size={50} />
            </Center>
          }
        >
          <VaultsPageContent />
        </Suspense>
      </Container>
    </>
  );
}
