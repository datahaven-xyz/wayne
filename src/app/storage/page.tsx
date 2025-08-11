import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { MainTitle } from '@/components/MainTitle';
import { PageLoader } from '@/components/PageLoader';
import { StoragePageContent } from '@/components/pages/storage/StoragePageContent';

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

export default async function StoragePage() {
  return (
    <Container>
      <MainTitle title="Storage" />
      <Suspense fallback={<PageLoader />}>
        <StoragePageContent />
      </Suspense>
    </Container>
  );
}
