import { MainTitle } from '@/components/MainTitle';
import { VaultInfoPageContent } from '@/components/pages/vaults/VaultInfoPageContent';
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

export default async function VaultsInfoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const title = `Vault: ${id}`;

  return (
    <Container>
      <MainTitle
        title={title}
        tooltip={`Vault info page for the vault ${id}`}
      />
      <Suspense
        fallback={
          <Center mih={'60vh'}>
            <Loader size={50} />
          </Center>
        }
      >
        <VaultInfoPageContent id={id} />
      </Suspense>
    </Container>
  );
}
