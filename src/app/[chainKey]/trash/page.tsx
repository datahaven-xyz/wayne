import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { MainTitle } from '@/components/MainTitle';
import { PageAuthWrapper } from '@/components/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { TrashPageContent } from '@/components/pages/trash/TrashPageContent';
import { checkAuthentication } from '@/utils/auth';

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Trash';
  const description = 'Trash';

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function TrashPage() {
  const isAuthenticated = await checkAuthentication();

  return (
    <PageAuthWrapper isAuthSSR={isAuthenticated}>
      <Container>
        <MainTitle title="Trash" tooltip="Trash" />
        <Suspense fallback={<PageLoader />}>
          <TrashPageContent />
        </Suspense>
      </Container>
    </PageAuthWrapper>
  );
}
